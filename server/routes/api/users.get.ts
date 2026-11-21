import { defineHandler, type H3Event } from "nitro";

export default defineHandler(async (_event: H3Event) => {
  return [
    { id: 1, username: "user1" },
    { id: 2, username: "user2" },
    { id: 3, username: "user3" },
  ];
});
