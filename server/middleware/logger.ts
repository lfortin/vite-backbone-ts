import { defineHandler, type H3Event } from "nitro";

export default defineHandler(async (event: H3Event) => {
  let log = `${event.req.method} ${event.req.url}`;
  console.log(log);
});
