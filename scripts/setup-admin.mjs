import { randomBytes } from "node:crypto";
import { writeFile } from "node:fs/promises";
import readline from "node:readline/promises";
import bcrypt from "bcryptjs";
if(!process.stdin.isTTY) { console.error("Run admin:setup yourself in an interactive terminal. Password input is hidden."); process.exit(1); }
const terminal=readline.createInterface({input:process.stdin,output:process.stdout});
const email=(await terminal.question("Admin email: ")).trim(); terminal.close();
if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { console.error("A valid admin email is required."); process.exit(1); }
function hidden(prompt) {
 process.stdout.write(prompt);process.stdin.setRawMode(true);process.stdin.resume();
 return new Promise((resolve,reject)=> {
  let value="";
  const onData=chunk=> { for(const char of chunk.toString()) {
   if(char==='\u0003') { cleanup();reject(Error("Cancelled"));return; }
   if(char==='\r'||char==='\n') { cleanup();resolve(value);return; }
   if(char==='\u007f'||char==='\b') value=value.slice(0,-1); else if(char>=' ') value+=char;
  }};
  function cleanup(){process.stdin.off("data",onData);process.stdin.setRawMode(false);process.stdin.pause();process.stdout.write("\n");}
  process.stdin.on("data",onData);
 });
}
try {
 const password=await hidden("New admin password (hidden): ");
 const repeat=await hidden("Confirm password (hidden): ");
 if(password!==repeat||password.length<12||Buffer.byteLength(password)>72) throw Error("Passwords must match and contain at least 12 characters, at most 72 UTF-8 bytes.");
 const hash=await bcrypt.hash(password,12);
 const content=`AUTH_SECRET=${randomBytes(48).toString("base64url")}\nADMIN_EMAIL=${email}\nADMIN_PASSWORD_HASH=${hash}\n`;
 await writeFile(".env.admin.local",content,{flag:"wx",mode:0o600});
 console.log("Created ignored .env.admin.local. Values were not printed. Copy its three values into hosting secrets yourself; never send them in chat.");
} catch(error) { console.error(error.code==='EEXIST' ? ".env.admin.local already exists; it was not overwritten." : "Admin setup did not complete. Use matching passwords of 12+ characters (at most 72 UTF-8 bytes), or retry if cancelled."); process.exitCode=1; }
