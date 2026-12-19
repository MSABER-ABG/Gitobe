import http from "node:http";import fs from "node:fs";import path from "node:path";import {fileURLToPath} from "node:url";import {makeHandler} from "./mirror-handler.mjs";
const d=path.dirname(fileURLToPath(import.meta.url));const cfg=JSON.parse(fs.readFileSync(path.join(d,"serve.config.json"),"utf8"));
const af=path.join(d,"capture","api.json");const api=fs.existsSync(af)?JSON.parse(fs.readFileSync(af,"utf8")):{};
http.createServer(makeHandler({root:path.join(d,"mirror"),origin:cfg.origin,host:cfg.host,api,offline:cfg.offline,landing:cfg.landing,gate:cfg.gate||null,inject:fs.existsSync(path.join(d,"capture","inject.html"))?fs.readFileSync(path.join(d,"capture","inject.html"),"utf8"):""})).listen(process.env.PORT||8080,()=>console.log("running on port "+(process.env.PORT||8080)));
