// import { readFile, readFileSync, writeFile } from "fs";


// const load_conversations = async (session_id: string)  :Promise<Array<ChatCompletionMessageParam>[]>  =>    {
//     const file_path = `../memory/${session_id}.json`;

//     let history : Array<ChatCompletionMessageParam>[] = [];

//     const data =   readFileSync(file_path ,{encoding : "utf8"})
//      history = JSON.parse(data.toString()).messages

//   return history
   
// };


// const save_conversations = async (
//   session_id: string,
//   message: Array<ChatCompletionMessageParam>
// ) => {

//     const file_path = `../memory/${session_id}.json`;


//     readFile(file_path , (err , data)=> {


//        const history : Array<ChatCompletionMessageParam>[] = JSON.parse(data.toString()).messages

//        const final_message = { messages :  history.concat(message) }
        
//        writeFile(file_path , JSON.stringify(final_message) , {encoding : "utf-8" , flag : "w"} , (err)=> {

//         if (err) {
//             console.log("error occured during write")
//         }
//        })
//     })

// };
