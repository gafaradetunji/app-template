"use client";

import { Box, Stack, Typography } from "@mui/material";
import { useAppStore, usePingApi } from "@/common/hooks";
import { AppButton, RowStack } from "@/ui/modules/components";

export const Home = () => {
  const { isAuthenticated, user, logout, login } = useAppStore();
  const { data, isError, isLoading, isFetching, refetch } = usePingApi();

  const handleLogin = () => {
    login({
      id: "1",
      name: "John Doe",
      email: "john@example.com",
    });
  };

  const resolveApiResult = (): string => {
    if (isLoading || isFetching) {
      return "Loading...";
    }

    if (isError) {
      return "Error fetching data";
    }

    if (data?.success) {
      return data.data;
    }
    return "No data";
  };

  return (
    <Stack
      justifyContent={"center"}
      alignItems={"center"}
      sx={{
        width: "100vw",
        height: "100vh",
      }}
    >
      <Box>
        <Typography
          variant={"h4"}
          sx={{
            fontWeight: 600,
            fontFamily: (theme) => theme.font.title,
          }}
        >
          Demo Page (To Get You Started)
        </Typography>

        <RowStack
          justifyContent={"space-between"}
          sx={{
            marginTop: "80px",
          }}
        >
          <Typography
            variant={"h5"}
            sx={{
              "& > span": {
                fontWeight: 600,
              },
            }}
          >
            Ping API Result: <span>{resolveApiResult()}</span>
          </Typography>
          <AppButton onClick={() => refetch()} disabled={isLoading || isFetching}>
            Retry
          </AppButton>
        </RowStack>

        {isAuthenticated && (
          <RowStack
            justifyContent={"space-between"}
            sx={{
              marginTop: "30px",
            }}
          >
            <Typography
              variant={"h5"}
              sx={{
                "& > span": {
                  fontWeight: 600,
                },
              }}
            >
              Welcome, <span>{user?.name}</span>
            </Typography>
            <AppButton onClick={logout}>Logout</AppButton>
          </RowStack>
        )}

        {!isAuthenticated && (
          <RowStack
            justifyContent={"space-between"}
            sx={{
              marginTop: "30px",
            }}
          >
            <Typography
              variant={"h5"}
              sx={{
                "& > span": {
                  fontWeight: 600,
                },
              }}
            >
              You are not logged in
            </Typography>
            <AppButton onClick={handleLogin}>Login</AppButton>
          </RowStack>
        )}
      </Box>
    </Stack>
  );
};
