import express, { type Request, type Response } from "express";
import OpenAI from "openai";
import { me } from "./me";
const app = express();
app.use(express.json());
import cors from "cors";
import { readFile, readFileSync, writeFile } from "fs";

import type { ChatCompletionMessageParam } from "openai/resources";

app.use(cors());

const llm = new OpenAI({
  apiKey: process.env.OPEN,
});

const load_conversations = async (
  session_id: string
): Promise<Array<ChatCompletionMessageParam>> => {
  const file_path = `../memory/${session_id}.json`;

  let history: Array<ChatCompletionMessageParam> = [];

  const data = readFileSync(file_path, { encoding: "utf8" });
  history = JSON.parse(data.toString()).messages;

  return history;
};

const save_conversations = async (
  session_id: string,
  message: Array<ChatCompletionMessageParam>
) => {
  const file_path = `../memory/${session_id}.json`;

  readFile(file_path, (err, data) => {
    const history: Array<ChatCompletionMessageParam> = JSON.parse(
      data.toString()
    ).messages;

    const final_message = { messages: history.concat(message) };

    writeFile(
      file_path,
      JSON.stringify(final_message),
      { encoding: "utf-8", flag: "w" },
      (err) => {
        if (err) {
          console.log("error occured during write");
        }
      }
    );
  });
};

app.post("/chat", async (req: Request, res: Response) => {
  const message: string = req.body.message;

  const history = await load_conversations("1");
  const appended_history = history.concat([{role : "user" , content :  message}])


  const llm_message = ([{ role: "system", content: me }] as Array<ChatCompletionMessageParam>).concat(appended_history)
  console.log(llm_message)
  

  const response = await llm.chat.completions.create({
    messages: llm_message,
    model: "gpt-5-nano",
  });




 await save_conversations("1" , [{role : "user" , content : message} , {role : "assistant" , content : response.choices[0]?.message.content }])
  res.json({
    message: response.choices[0]?.message.content,
  });
});

app.listen(8000, () => {
  console.log("app is listening on port 3000");
});



