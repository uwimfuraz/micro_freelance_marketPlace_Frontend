// frontend/src/pages/ProjectChat.tsx
import React, { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector, RootState } from "../store";
import {
  getConversationByTaskAsync,
  getMessagesAsync,
  addMessage,
  clearChat,
} from "../store/slices/conversationSlice";
import { socketService } from "../socket";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  CircularProgress,
  Alert,
  Avatar,
  IconButton,
  Divider,
} from "@mui/material";
import { Send, ArrowBack } from "@mui/icons-material";
import { Message } from "../types";

const ProjectChat: React.FC = () => {
  const { taskId } = useParams<{ taskId: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { user } = useAppSelector((state: RootState) => state.auth);
  const { activeConversation, messages, isLoading, error } = useAppSelector(
    (state) => state.conversation
  );

  const [newMessage, setNewMessage] = useState("");

  // Effect to fetch conversation and message data
  useEffect(() => {
    if (taskId) {
      dispatch(getConversationByTaskAsync(taskId));
    }
    // Cleanup on component unmount
    return () => {
      dispatch(clearChat());
    };
  }, [dispatch, taskId]);

  // Effect to join socket room and listen for new messages
  useEffect(() => {
    if (activeConversation) {
      // Fetch message history
      dispatch(getMessagesAsync(activeConversation.id));

      // Join the conversation-specific socket room
      socketService.emit("join_conversation", activeConversation.id);

      // Listen for incoming messages
      socketService.on("new_message", (message: Message) => {
        dispatch(addMessage(message));
      });
    }
  }, [dispatch, activeConversation]);

  // Effect to scroll to the bottom of the message list
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() && activeConversation) {
      socketService.emit("send_message", {
        conversationId: activeConversation.id,
        content: newMessage,
      });
      setNewMessage("");
    }
  };

  const getOtherParticipant = () => {
    return activeConversation?.participants.find((p) => p.id !== user?.id);
  };

  if (isLoading && !activeConversation) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ m: 3 }}>
        {error}
      </Alert>
    );
  }

  return (
    <Box sx={{ p: { xs: 1, sm: 2, md: 3 } }}>
      <Paper
        sx={{
          height: "calc(100vh - 120px)",
          display: "flex",
          flexDirection: "column",
          borderRadius: 3,
        }}
      >
        {/* Chat Header */}
        <Box
          sx={{
            p: 2,
            borderBottom: "1px solid #e0e0e0",
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          <IconButton onClick={() => navigate(-1)}>
            <ArrowBack />
          </IconButton>
          <Avatar src={getOtherParticipant()?.avatar} />
          <Box>
            <Typography variant="h6">
              {getOtherParticipant()?.firstName}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Discussion for project: {activeConversation?.task?.title}
            </Typography>
          </Box>
        </Box>

        {/* Message Area */}
        <Box
          sx={{
            flexGrow: 1,
            overflowY: "auto",
            p: 3,
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          {messages.map((msg, index) => {
            const isMe = msg.sender?.id === user?.id;
            return (
              <Box
                key={index}
                sx={{
                  display: "flex",
                  justifyContent: isMe ? "flex-end" : "flex-start",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "flex-end",
                    gap: 1,
                    maxWidth: "70%",
                  }}
                >
                  {!isMe && (
                    <Avatar
                      src={msg.sender?.avatar}
                      sx={{ width: 28, height: 28 }}
                    />
                  )}
                  <Paper
                    sx={{
                      p: 1.5,
                      borderRadius: 3,
                      borderBottomLeftRadius: isMe ? 3 : 0,
                      borderBottomRightRadius: isMe ? 0 : 3,
                      bgcolor: isMe ? "primary.main" : "grey.200",
                      color: isMe ? "white" : "black",
                    }}
                  >
                    <Typography variant="body2">{msg.content}</Typography>
                  </Paper>
                </Box>
              </Box>
            );
          })}
          <div ref={messagesEndRef} />
        </Box>

        <Divider />

        {/* Message Input */}
        <Box
          component="form"
          onSubmit={handleSendMessage}
          sx={{ p: 2, display: "flex", gap: 2 }}
        >
          <TextField
            fullWidth
            variant="outlined"
            size="small"
            placeholder="Type your message..."
            value={newMessage}
            onChange={(e: any) => setNewMessage(e.target.value)}
            autoComplete="off"
          />
          <Button type="submit" variant="contained" endIcon={<Send />}>
            Send
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default ProjectChat;
