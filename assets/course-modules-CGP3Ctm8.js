const e=[{id:"module-1",number:1,slug:"ai-re-mindset",title:"AI Reverse Engineering Mindset & การเลือก/สั่งงาน AI",shortTitle:"AI Mindset & Prompting",subtitle:"เปลี่ยนจากการพิมพ์สั่ง AI แบบลอยๆ ให้กลายเป็นกระบวนการ Spec-First, Modular Prompting และการเลือกใช้ Cloud vs Local LLM อย่างถูกงาน",phase:"analyze",difficulty:"เริ่มต้น",estimatedHours:"3–4 ชม.",iconName:"BrainCircuit",overview:'หัวใจของงาน Reverse Engineering และ Automation ยุค AI ไม่ใช่การหา "พรอมต์วิเศษ" ที่สั่งทีเดียวได้ทั้งระบบ แต่คือการป้อนหลักฐานจริง (HAR, cURL, OpenAPI Schema, Error Log) แล้วแตกงานเป็นโมดูลย่อยที่มี Input/Output ชัดเจน เพื่อให้ Claude Code, Codex หรือ Antigravity เขียนโค้ดได้อย่างแม่นยำและตรวจสอบซ้ำได้',coursePromise:'คอร์สราคาสูงมักโปรโมตว่า "ไม่ต้องเขียนโค้ดเป็น แค่สั่ง AI ก็แกะ API และสร้างบอทขายได้ในไม่กี่ชั่วโมง"',realityCheck:'AI เขียนโค้ดเร็วมากเมื่อได้ Spec และ Traffic จริง แต่ถ้าสั่งกว้างๆ เช่น "ทำบอทโพสต์ TikTok ให้หน่อย" AI จะเดา Endpoint มั่ว ติด Safety Refusal หรือเขียนโค้ดที่รันจริงไม่ได้ คนที่คุมงานได้จริงต้องอ่าน HTTP, แยกโมดูล และตรวจ Output เองเป็น',lessons:[{id:"m1-l1",title:"Modular Prompting & Spec-First: ทำไมสั่ง AI ก้อนเดียวแล้วพัง",summary:"วิธีแตกงาน Automation/API ออกเป็นสเปกย่อย (Discovery -> Contract -> Client -> Worker) เพื่อให้ AI Coding Agent ทำงานจบจริงไม่หลุด Context",howItWorks:["เริ่มจากการเขียนเอกสาร SPEC.md สั้นๆ ไม่เกิน 1 หน้า ระบุเป้าหมาย, ขอบเขต (In/Out of Scope), Input/Output และเงื่อนไขการตรวจผ่าน (DoD)","แยกงานออกเป็น 4 ชั้นชัดเจน: (1) Schema & Types (2) HTTP Client (3) Business Logic / Retry (4) CLI หรือ API Wrapper ห้ามสั่งให้สร้างทั้ง 4 ชั้นในพรอมต์เดียว","แนบตัวอย่าง Request/Response จริง (ที่ลบ Token/Cookie ส่วนตัวออกแล้ว) เพื่อให้ AI สร้าง Pydantic Model หรือ TypeScript Interface ตรงตามโครงสร้างจริง","ล็อกกฎการทดสอบทุกขั้น เช่น บังคับให้ AI เขียน Unit Test ด้วย Mock Response ก่อนยิง API จริง และ Commit Git ทุกครั้งที่ผ่าน 1 โมดูล","แนวทาง Google Antigravity 2.0 (สรุปจาก 100 ช่องอัปเดต ต.ค.–ธ.ค. 2026): แยก Rules + Skills + Hooks + MCP Servers ให้ชัด แตกงานใหญ่ด้วย `/swarm` หรือ Dynamic Workflows และสลับโมเดลตามเฟส (Orchestrator วางแผน / Gemini 4 Neon รันไว) เพื่อลดอาการติด Rate Limit และประหยัดโควต้าได้สูงสุด 4 เท่า"],courseAngle:'คอร์ส 99,000 มักขาย "Template Prompt สำเร็จรูป" และสาธิตให้ดูตอนสั่ง AI สร้างสคริปต์ขนาดเล็กที่เตรียมข้อมูลไว้แล้ว แต่ในงานจริงระบบมีหลายสิบไฟล์ ต้องคุมด้วย Spec-First + Context Hygiene',aiCapability:"full",aiCapabilityNote:"AI ทำได้ดีมากในการช่วยร่าง Spec, แตก Task, สร้าง Type Contract และเขียนโค้ดทีละโมดูล เมื่อมนุษย์เป็นคนตรวจความถูกต้องและคุมขอบเขต",tools:[{name:"Claude Code",purpose:"CLI Coding Agent สำหรับอ่านโค้ดทั้งโปรเจกต์ แก้ไฟล์ และรันเทสแบบ Modular",url:"https://code.claude.com/docs/en/overview"},{name:"OpenAI Codex CLI",purpose:"Terminal Agent สำหรับรันงานเขียนโค้ด, Refactor และตรวจ Diff ใน Sandbox",url:"https://github.com/openai/codex"},{name:"OpenAPI Specification",purpose:"มาตรฐานอธิบาย REST API Contract เพื่อให้ AI และทีมอ่านตรงกัน 100%",url:"https://spec.openapis.org/"}],codeExample:{title:"ตัวอย่างโครงสร้าง Spec-First Prompt สำหรับสั่ง Coding Agent",language:"markdown",code:`# TASK: สร้าง Typed HTTP Client สำหรับดึงรายการสินค้า (Official API)

## 1. Context & Input Contract
- อ้างอิง Schema จากไฟล์ \`docs/openapi-products.yaml\`
- ใช้ Python 3.12 + \`httpx.AsyncClient\` + \`pydantic v2\`

## 2. Owned Files (แก้เฉพาะ 2 ไฟล์นี้)
- \`src/clients/product_client.py\`
- \`tests/test_product_client.py\`

## 3. Requirements
- รองรับ Cursor Pagination (\`next_cursor\`)
- มี Exponential Backoff เมื่อเจอ HTTP 429 / 503 สูงสุด 3 ครั้ง
- ห้าม Hardcode Token — อ่านจาก \`os.environ["API_TOKEN"]\`

## 4. Definition of Done (DoD)
- รัน \`pytest tests/test_product_client.py\` ผ่าน 100% ด้วย Mock Transport
- ไม่มีการยิง Live Endpoint ระหว่างรัน Test`,explanation:"การกำหนด Owned Files, Input Contract และคำสั่งตรวจผ่าน (DoD) ช่วยลดอาการ AI แก้ไฟล์มั่วและทำให้ผลลัพธ์ตรวจสอบได้ทันที"},warnings:["ห้ามวาง Cookie, Session ID หรือ API Secret จริงลงในพรอมต์ที่ส่งขึ้น Cloud LLM โดยไม่ Redact ค่าความลับออกก่อน","การสั่งงานใหญ่ก้อนเดียวโดยไม่ทำ Git Checkpoint จะทำให้ย้อนกลับยากเมื่อ AI แก้โค้ดพังข้ามหลายไฟล์"],references:[{title:"Claude Code Official Documentation",url:"https://code.claude.com/docs/en/overview",type:"docs",lang:"EN",note:"คู่มือทางการสำหรับการใช้งาน Claude Code และการจัดโครงสร้างโปรเจกต์ด้วย CLAUDE.md"},{title:"OpenAI Codex CLI Repository",url:"https://github.com/openai/codex",type:"github",lang:"EN",note:"ซอร์สโค้ดและแนวทางสั่งงาน Codex CLI แบบปลอดภัยใน Sandbox"},{title:"Swagger / OpenAPI Documentation",url:"https://swagger.io/docs/",type:"docs",lang:"EN",note:"คู่มือเขียน OpenAPI YAML/JSON เพื่อใช้เป็น Contract กลางก่อนสั่ง AI เขียนโค้ด"},{title:"Google Antigravity Official — 2.0 & Automations Livestream",url:"https://www.youtube.com/@googleantigravity",type:"youtube",lang:"EN",note:"ช่องทางการของ Google Antigravity (อัปเดต ธ.ค. 2026) สอน Antigravity 2.0, Dynamic Workflows และ Automations"}]},{id:"m1-l2",title:"HAR / cURL -> OpenAPI Spec: ป้อนหลักฐานจริงให้ AI ไม่มโน Endpoint",summary:"วิธีทำความสะอาดไฟล์ HAR (HTTP Archive) และแปลง Request จริงให้เป็น OpenAPI Spec ขนาดกะทัดรัดก่อนส่งให้ AI วิเคราะห์",howItWorks:["Export Traffic จากเบราว์เซอร์หรือ Proxy เป็นไฟล์ `.har` หรือคัดลอกเฉพาะ Endpoint ที่เกี่ยวข้องเป็น `cURL`","กรอง Noise ทิ้งทั้งหมด เช่น ไฟล์ภาพ (`.png`, `.webp`), ฟอนต์, CSS, Analytics และ Telemetry เพื่อให้เหลือเฉพาะ JSON API ที่มีผลต่อ Flow งาน","ทำ Sanitization ลบค่า Sensitive ได้แก่ `Authorization`, `Cookie`, `Set-Cookie`, อีเมล และเบอร์โทรออกเป็น Placeholder เช่น `<REDACTED_TOKEN>`","ให้ AI สรุป Endpoint, Method, Query Params, Request Body และ Response JSON Schema ออกมาเป็นไฟล์ `openapi.yaml` กลาง แล้วค่อยใช้ไฟล์นั้นสั่งสร้าง Client"],courseAngle:'คอร์สราคาแพงมักสอนให้โยน cURL ยาวๆ เข้าแชท AI แล้วสั่ง "แปลงเป็น Python ให้หน่อย" ซึ่งใช้ได้แค่ 1–2 Endpoint แต่พอระบบมี 10+ Endpoint จะพังทันทีถ้าไม่จัดเป็น OpenAPI Spec กลาง',aiCapability:"full",aiCapabilityNote:"AI ถนัดมากในการแปลง cURL/HAR ที่กรองแล้วให้เป็น OpenAPI Schema, Pydantic Model หรือ TypeScript Type ที่สะอาดและนำกลับมาใช้ซ้ำได้",tools:[{name:"Chrome DevTools Network",purpose:"บันทึกและ Export ไฟล์ HAR หรือ Copy as cURL จากเว็บที่ทดสอบ",url:"https://developer.chrome.com/docs/devtools/network/"},{name:"Swagger / OpenAPI",purpose:"ตรวจ Validate ไฟล์ OpenAPI YAML ที่ AI สร้างขึ้น",url:"https://swagger.io/docs/"},{name:"HTTP Toolkit",purpose:"ดักจับและ Export Traffic สะอาดๆ แยกตาม Request/Response",url:"https://httptoolkit.com/"}],codeExample:{title:"สคริปต์ Python กรองไฟล์ HAR และลบ Token/Cookie ก่อนส่งให้ AI",language:"python",code:`import json
from pathlib import Path

SENSITIVE_HEADERS = {"authorization", "cookie", "set-cookie", "x-api-key"}

def sanitize_har(input_path: str, output_path: str, host_filter: str) -> None:
    har = json.loads(Path(input_path).read_text(encoding="utf-8"))
    cleaned = []

    for entry in har.get("log", {}).get("entries", []):
        req = entry["request"]
        res = entry["response"]
        url = req["url"]
        mime = res.get("content", {}).get("mimeType", "")

        if host_filter not in url or "json" not in mime:
            continue

        headers = {
            h["name"]: ("<REDACTED>" if h["name"].lower() in SENSITIVE_HEADERS else h["value"])
            for h in req.get("headers", [])
        }
        cleaned.append({
            "method": req["method"],
            "url": url,
            "headers": headers,
            "status": res["status"],
            "response_sample": res.get("content", {}).get("text", "")[:1200],
        })

    Path(output_path).write_text(json.dumps(cleaned, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Exported {len(cleaned)} sanitized JSON entries -> {output_path}")`,explanation:"ลดขนาดไฟล์ HAR จากหลายสิบ MB ให้เหลือเฉพาะ JSON API ที่สะอาด ปลอดภัย และประหยัด Token ของ AI ได้มากกว่า 90%"},warnings:["ไฟล์ HAR ดิบจาก Chrome มักมี Session Cookie และ JWT Token ของบัญชีคุณครบถ้วน ห้ามอัปโหลดขึ้น GitHub หรือส่งต่อให้คนอื่นโดยไม่ล้างข้อมูลก่อน","อย่าส่งไฟล์ HAR ขนาด 20MB ทั้งก้อนเข้า LLM เพราะจะกิน Context Window เต็มทันทีและทำให้ AI ตอบมั่ว"],references:[{title:"Chrome DevTools Network Reference (HAR Export)",url:"https://developer.chrome.com/docs/devtools/network/",type:"docs",lang:"EN",note:"วิธีบันทึก กรอง และ Export ไฟล์ HAR จาก Chrome DevTools"},{title:"OpenAPI Specification Official Spec",url:"https://spec.openapis.org/",type:"docs",lang:"EN",note:"โครงสร้างมาตรฐาน OpenAPI 3.1 สำหรับนิยาม REST API"},{title:"OWASP API Security Project",url:"https://owasp.org/www-project-api-security/",type:"docs",lang:"EN",note:"ทำความเข้าใจเรื่อง Sensitive Data Exposure และความปลอดภัยของ API"}]},{id:"m1-l3",title:"Cloud LLM vs Local LLM (Ollama + Qwen/DeepSeek) ใน Private Lab",summary:"เปรียบเทียบข้อดี-ข้อเสียระหว่าง Cloud Coding Model กับ Local Model ที่รันบนเครื่องตัวเองสำหรับงานวิเคราะห์ข้อมูลส่วนตัวและ Lab ภายใน",howItWorks:["ใช้ Cloud Model ระดับแนวหน้า (เช่น Claude Sonnet/Opus, Gemini Pro, GPT/Codex) สำหรับงานออกแบบสถาปัตยกรรม, Refactor โค้ดใหญ่ และวางแผนระบบ เพราะความแม่นยำและ Context Window สูงกว่ามาก","ใช้ Local LLM ผ่าน Ollama (เช่น ตระกูล Qwen2.5-Coder หรือ DeepSeek-Coder) เมื่อต้องการวิเคราะห์ Log ภายในองค์กร, ข้อมูลลูกค้าภายใต้ PDPA หรือไฟล์ที่ห้ามส่งออกนอกเครือข่าย","ประเมินสเปกฮาร์ดแวร์ตามความเป็นจริง: โมเดล 7B–14B (Q4) ใช้ RAM/VRAM ราว 8–16GB รันได้ลื่นบน Apple Silicon หรือ GPU ระดับกลาง แต่ความสามารถด้าน Agentic Multi-file ยังตามหลัง Cloud รุ่นท็อป","จัด Workflow แบบ Hybrid: ล้างข้อมูลความลับด้วยสคริปต์ Local หรือ Local LLM ก่อน แล้วค่อยส่งเฉพาะ Schema สะอาดๆ ให้ Cloud Model ออกแบบและเขียน Production Code"],courseAngle:'บางคอร์สสร้างภาพว่า "ลง Local LLM แล้วจะปลดล็อกทำได้ทุกอย่างแทน Cloud ฟรี 100%" ซึ่งไม่จริงทั้งหมด — Local Model เหมาะกับ Privacy และงานย่อยเฉพาะทาง แต่งานซับซ้อนยังแพ้ Cloud Model และไม่ได้ทำให้สิ่งที่ผิดกฎหมายกลายเป็นถูกกฎหมาย',aiCapability:"partial",aiCapabilityNote:"AI ช่วยแนะนำขนาดโมเดลและเขียนสคริปต์เชื่อมต่อ Ollama API ได้ แต่การติดตั้งไดรเวอร์ GPU, การจัดสรร VRAM และการกำหนดนโยบายข้อมูล (Data Governance) มนุษย์ต้องตัดสินใจเอง",tools:[{name:"Ollama",purpose:"รัน Local LLM บน macOS, Linux และ Windows ผ่าน CLI และ REST API",url:"https://ollama.com"},{name:"Ollama GitHub",purpose:"เอกสาร API, Modelfile และการตั้งค่า Context Length / GPU Layers",url:"https://github.com/ollama/ollama"},{name:"Anthropic Docs",purpose:"เปรียบเทียบความสามารถ Context, Tool Use และราคาของ Cloud Model",url:"https://docs.anthropic.com"}],codeExample:{title:"เรียกใช้ Local Model ผ่าน Ollama เพื่อสรุป JSON Schema แบบ Offline",language:"bash",code:`# 1. ดึงโมเดลสายโค้ดขนาดกลางมาไว้บนเครื่อง (ใช้ RAM/VRAM ~10GB)
ollama pull qwen2.5-coder:14b

# 2. ส่งไฟล์ JSON ตัวอย่างที่ยังไม่อยากอัปขึ้น Cloud ให้สรุปเป็น Schema ภายในเครื่อง
curl -s http://localhost:11434/api/generate -d '{
  "model": "qwen2.5-coder:14b",
  "stream": false,
  "prompt": "สรุป JSON นี้เป็น Pydantic v2 Model โดยตัดค่าจริงออกทั้งหมด: {"order_id":"ORD-001","total":1290.50,"status":"paid"}"
}' | jq -r '.response'`,explanation:"ข้อมูลดิบจะอยู่เฉพาะใน `localhost` เหมาะสำหรับงานที่ติดข้อกำหนด PDPA หรือข้อมูลลูกค้าก่อนส่งเฉพาะโครงสร้าง Schema ไปพัฒนาต่อ"},warnings:["การใช้ Local LLM ไม่ได้ยกเว้นกฎหมาย พ.ร.บ. คอมพิวเตอร์ หรือ Terms of Service ของแพลตฟอร์มเป้าหมาย — ใช้เฉพาะกับระบบของตนเองหรือระบบที่ได้รับอนุญาตทดสอบเท่านั้น","ระวังอย่าเปิดพอร์ต Ollama (`11434`) ออกสู่ Public Internet บน VPS โดยไม่มี Firewall/Auth เพราะคนอื่นจะยิงใช้ GPU เครื่องคุณฟรีทันที"],references:[{title:"Ollama Official Website & Model Library",url:"https://ollama.com",type:"tool",lang:"EN",note:"ดาวน์โหลด Ollama และดูรายการโมเดล Open-Weight ที่รองรับ"},{title:"Ollama GitHub Documentation",url:"https://github.com/ollama/ollama",type:"github",lang:"EN",note:"คู่มือ REST API, การตั้งค่า OLLAMA_HOST และการใช้งานร่วมกับ Docker"},{title:"NetworkChuck YouTube Channel (Self-Hosted AI & Networking)",url:"https://www.youtube.com/@NetworkChuck",type:"youtube",lang:"EN",note:"วิดีโอสอนติดตั้ง Local LLM, Docker และพื้นฐาน Network แบบเข้าใจง่าย"}]}]},{id:"module-2",number:2,slug:"web-http-api-traffic",title:"แกะ Web & HTTP/API Traffic อย่างเป็นระบบ",shortTitle:"Web & HTTP Traffic",subtitle:"ทำความเข้าใจวงจร Request/Response ผ่าน Chrome DevTools, HTTPS Intercepting Proxy และแปลงเป็น Python Async Client ที่เสถียรระดับ Production",phase:"analyze",difficulty:"เริ่มต้น",estimatedHours:"4–5 ชม.",iconName:"Globe",overview:"ก่อนจะสร้างระบบเชื่อมต่อข้อมูลหรือ Automation ใดๆ คุณต้องอ่าน HTTP Traffic ให้ขาด ทั้ง Method, Header, Cookie, Auth Flow, Pagination และ Rate Limit บทนี้พาไล่ตั้งแต่เครื่องมือฟรีใน Chrome ไปจนถึง Proxy มืออาชีพอย่าง mitmproxy, HTTP Toolkit, Proxyman และ Burp Suite Community พร้อมเขียน `httpx` Client แบบมืออาชีพ",coursePromise:'คอร์สมักบอกว่า "เปิด Network Tab ก๊อป cURL แล้วโยนให้ AI ก็ได้บอทดึงข้อมูลทุกเว็บในโลก"',realityCheck:"การก๊อป cURL ทำงานได้แค่กับเว็บที่ไม่มี Dynamic Token หรือ Anti-Bot ซับซ้อน ในโลกจริงคุณต้องแยกให้ออกว่า Header ไหนจำเป็น Header ไหนหมดอายุใน 5 นาที และจะจัดการ Pagination, 429 Rate Limit กับ Session Refresh อย่างไรให้ระบบไม่พัง",lessons:[{id:"m2-l1",title:"แกะ Fetch/XHR ด้วย Chrome DevTools -> Copy as cURL & Export HAR",summary:"เทคนิคกรองหา API หลักในหน้าเว็บที่เต็มไปด้วย Script นับร้อย ตรวจดู Auth Header และทดลองยิงซ้ำแบบ Minimal Request",howItWorks:["เปิด Chrome DevTools (`Cmd+Opt+I` บน Mac / `F12` บน Windows) ไปที่แท็บ **Network** แล้วติ๊ก `Preserve log` และ `Disable cache`","กดตัวกรอง **Fetch/XHR** เพื่อซ่อนรูปภาพและไฟล์ Static ทั้งหมด จากนั้นลองคลิกเปลี่ยนหน้า/ค้นหาบนเว็บที่ต้องการศึกษาเพื่อดู Endpoint ที่ถูกเรียกจริง","ตรวจ 4 แท็บสำคัญของ Request นั้น: **Headers** (URL, Method, Auth/CSRF), **Payload** (Query/JSON Body), **Preview** (โครงสร้าง JSON Response) และ **Initiator** (บรรทัด JS ที่ยิง Request)","คลิกขวาเลือก **Copy -> Copy as cURL** แล้วนำไปทดสอบตัด Header ที่ไม่จำเป็นออกทีละตัว เพื่อหาชุด Header ขั้นต่ำ (Minimal Reproducible Request) ที่ยังคงได้ HTTP 200"],courseAngle:'คอร์สส่วนใหญ่มักหยุดแค่ขั้นตอน "Copy as cURL -> แปะลง ChatGPT" โดยไม่ได้สอนวิธีตัด Header ส่วนเกินหรือดู Initiator ทำให้สคริปต์ที่สร้างมาติด Cookie หมดอายุแล้วพังภายในไม่กี่ชั่วโมง',aiCapability:"partial",aiCapabilityNote:"AI ช่วยอธิบาย Header, แปลง cURL เป็น Python/Node และสร้าง Data Model ได้ทันที แต่ AI เปิดเบราว์เซอร์แทนคุณเพื่อดัก Traffic ใน Session จริงไม่ได้หากคุณไม่ส่งข้อมูลให้",tools:[{name:"Chrome DevTools Network",purpose:"เครื่องมือพื้นฐานฟรีในเบราว์เซอร์สำหรับดักดู Fetch/XHR, WebSocket และ Export HAR",url:"https://developer.chrome.com/docs/devtools/network/"},{name:"Python httpx",purpose:"HTTP Client สมัยใหม่รองรับ HTTP/2 และ Async เพื่อทดสอบยิง Request ที่วิเคราะห์แล้ว",url:"https://www.python-httpx.org/"}],codeExample:{title:"การทดสอบลดรูป cURL ให้เหลือเฉพาะ Header ที่จำเป็นจริง",language:"bash",code:`# ตัวอย่างการยิงทดสอบเฉพาะ Authorization + Accept แทนการก๊อปทั้ง 25 Headers จาก Chrome
curl -i -X GET "https://api.example.com/v1/orders?limit=20&cursor=eyJpZCI6MTAwfQ==" \\
  -H "Accept: application/json" \\
  -H "Authorization: Bearer \${API_ACCESS_TOKEN}"

# เช็ก 3 อย่างจาก Response Header:
# 1) HTTP/2 200 OK
# 2) X-RateLimit-Remaining / Retry-After
# 3) โครงสร้าง pagination: next_cursor หรือ has_more`,explanation:"การลดรูป Request ช่วยให้รู้ทันทีว่า Endpoint พึ่งพาแค่ Bearer Token หรือมี Anti-CSRF / Custom Signature Header ซ่อนอยู่ด้วย"},warnings:["ห้ามนำ Session Cookie ของบัญชีหลักไปรันสคริปต์ยิงถี่ๆ เพราะอาจโดนระบบ Security ระงับบัญชีอัตโนมัติ","ควรตรวจสอบ `robots.txt` และ Terms of Service ของเว็บไซต์ทุกครั้งก่อนทำระบบดึงข้อมูลอัตโนมัติ"],references:[{title:"Chrome DevTools: Inspect Network Activity",url:"https://developer.chrome.com/docs/devtools/network/",type:"docs",lang:"EN",note:"เอกสารทางการจาก Google Chrome อธิบายทุกฟีเจอร์ของแท็บ Network"},{title:"HTTPX Official Documentation",url:"https://www.python-httpx.org/",type:"docs",lang:"EN",note:"คู่มือใช้งาน Python httpx ทั้งแบบ Sync, Async และ HTTP/2"},{title:"Fireship YouTube Channel (Web & HTTP Fundamentals)",url:"https://www.youtube.com/@Fireship",type:"youtube",lang:"EN",note:"สรุปคอนเซปต์ HTTP, REST, OAuth และ Web Architecture แบบกระชับ"}]},{id:"m2-l2",title:"ดักจับ HTTPS Traffic ด้วย mitmproxy, HTTP Toolkit, Proxyman & Burp Suite",summary:"เปรียบเทียบและใช้งาน Intercepting Proxy ระดับมืออาชีพสำหรับดูและดีบัก Traffic จากแอปเดสก์ท็อป, CLI และระบบ Backend ที่ DevTools มองไม่เห็น",howItWorks:["เข้าใจหลักการ Man-in-the-Middle (MITM) Proxy ในเครื่องทดสอบของตัวเอง: Proxy จะสร้าง Root CA Certificate ชั่วคราวให้เครื่อง/เบราว์เซอร์ทดสอบยอมรับ เพื่อถอดรหัส HTTPS ใน Lab ของเราเองได้","เลือกเครื่องมือให้เหมาะกับงาน: **HTTP Toolkit** (ตั้งค่าง่ายสุด 1 คลิกสำหรับ Browser/Node/Python/Android), **Proxyman** (Native UI เร็วมากบน macOS), **mitmproxy** (เขียน Python Addon ดักแก้หรือบันทึก Traffic อัตโนมัติ) และ **Burp Suite Community** (มาตรฐานสาย Security Testing มี Repeater ให้ยิงซ้ำสะดวก)","ตั้งค่า Environment Variable (`HTTP_PROXY` / `HTTPS_PROXY`) ใน Terminal ทดสอบ เพื่อดักดู Traffic ที่สคริปต์ Python/Node ของเราเองยิงออกไปตรวจ Bug","ใช้ฟีเจอร์ Diff / Repeater เปรียบเทียบ Request ที่ผ่าน (200) กับ Request ที่โดนปฏิเสธ (401/403) เพื่อหา Header หรือ Parameter ที่ต่างกันอย่างแม่นยำ"],courseAngle:"คอร์สราคาสูงมักโชว์ Proxyman หรือ Burp Suite ให้ดูเหมือนเวทมนตร์ แต่ไม่ค่อยอธิบายเรื่อง Root CA Trust, HTTP/2 vs HTTP/1.1 และการเขียน Python Addon ใน mitmproxy เพื่อบันทึก Spec อัตโนมัติ",aiCapability:"partial",aiCapabilityNote:"AI เขียนสคริปต์ `mitmproxy` Addon และช่วยวิเคราะห์ Diff ของ Request/Response ได้ดีมาก แต่การติดตั้ง Certificate และตั้งค่า Proxy บน OS/อุปกรณ์ทดสอบ มนุษย์ต้องทำเอง",tools:[{name:"mitmproxy",purpose:"Open-source HTTPS Proxy (CLI/Web/Python Addon) สำหรับดักและสคริปต์ Traffic",url:"https://www.mitmproxy.org/"},{name:"HTTP Toolkit",purpose:"Open-source HTTP Debugger ตั้งค่าอัตโนมัติ 1 คลิกสำหรับหลายแพลตฟอร์ม",url:"https://httptoolkit.com/"},{name:"Proxyman",purpose:"Native macOS/Windows/Linux Web Debugging Proxy พร้อม Map Local & Breakpoint",url:"https://proxyman.io/"},{name:"Burp Suite Community",purpose:"ชุดเครื่องมือมาตรฐานสาย Web Security (Proxy + Repeater) จาก PortSwigger",url:"https://portswigger.net/burp/documentation"}],codeExample:{title:"Python Addon สำหรับ mitmproxy เพื่อดักบันทึก JSON API ลงไฟล์ NDJSON",language:"python",code:`# รันด้วยคำสั่ง: mitmdump -s capture_api.py --set target_host=api.example.com
import json
from mitmproxy import http, ctx

class JsonApiLogger:
    def load(self, loader):
        loader.add_option("target_host", str, "api.example.com", "Host to record")

    def response(self, flow: http.HTTPFlow) -> None:
        if ctx.options.target_host not in flow.request.pretty_host:
            return
        ctype = flow.response.headers.get("content-type", "")
        if "application/json" not in ctype:
            return

        record = {
            "method": flow.request.method,
            "url": flow.request.pretty_url,
            "status": flow.response.status_code,
            "response_preview": flow.response.get_text()[:500],
        }
        with open("captured_endpoints.ndjson", "a", encoding="utf-8") as f:
            f.write(json.dumps(record, ensure_ascii=False) + "\\n")

addons = [JsonApiLogger()]`,explanation:"ใช้ `mitmdump` บันทึกเฉพาะ JSON Endpoint ของระบบที่เรากำลังทดสอบ ช่วยสร้างเอกสาร API อัตโนมัติโดยไม่ต้องไล่ก๊อปทีละบรรทัด"},warnings:["เมื่อทดสอบเสร็จควรปิด System Proxy และถอน Root CA ทดสอบออกจากเครื่องหลักหากไม่จำเป็น เพื่อลดความเสี่ยงด้านความปลอดภัย","ห้ามใช้ Intercepting Proxy ดักจับ Traffic ของบุคคลอื่นหรือเครือข่ายสาธารณะโดยไม่ได้รับอนุญาตเป็นลายลักษณ์อักษร"],references:[{title:"mitmproxy Official Documentation",url:"https://www.mitmproxy.org/",type:"docs",lang:"EN",note:"คู่มือติดตั้งและเขียน Python Addon สำหรับ mitmproxy / mitmdump"},{title:"HTTP Toolkit Documentation",url:"https://httptoolkit.com/",type:"tool",lang:"EN",note:"เครื่องมือดัก HTTP(S) ที่เริ่มต้นได้เร็วที่สุดสำหรับมือใหม่และสาย Dev"},{title:"PortSwigger Burp Suite Documentation",url:"https://portswigger.net/burp/documentation",type:"docs",lang:"EN",note:"คู่มือ Burp Proxy, Repeater และ Web Security Academy ฟรี"},{title:"PortSwiggerTV YouTube Channel",url:"https://www.youtube.com/@PortSwiggerTV",type:"youtube",lang:"EN",note:"วิดีโอสอนใช้ Burp Suite และพื้นฐาน HTTP Security จากผู้สร้างโดยตรง"}]},{id:"m2-l3",title:"สร้าง Python httpx Client ระดับ Production: Pagination + Retry/Backoff",summary:"ยกระดับจากสคริปต์ `requests.get()` ธรรมดา สู่ Async HTTP Client ที่มี Timeout, Exponential Backoff, Rate-Limit Guard และ Pagination ครบชุด",howItWorks:["ใช้ `httpx.AsyncClient(http2=True, timeout=...)` เพื่อเชื่อมต่อซ้ำ (Connection Pooling) ได้เร็วกว่าการเปิด Connection ใหม่ทุกครั้งและรองรับ HTTP/2","กำหนด Timeout แยก 4 ค่า (`connect`, `read`, `write`, `pool`) เสมอ เพื่อป้องกันสคริปต์ค้างถาวร (Hanging Worker) เมื่อปลายทางไม่ตอบกลับ","เขียน Retry + Exponential Backoff พร้อม Jitter เฉพาะ Error ชั่วคราว (`429 Too Many Requests`, `502`, `503`, `504` และ `httpx.TransportError`) และอ่าน Header `Retry-After` หากเซิร์ฟเวอร์ส่งมา","ทำ Cursor/Page Pagination เป็น Async Generator (`async def iter_items()`) เพื่อให้ประมวลผลทีละหน้าโดยไม่กิน RAM จนล้น และตั้ง `max_pages` ป้องกัน Infinite Loop","แนวคิด Tiered Client จากการสำรวจช่องสาย Web/API 100 ช่อง: ใช้ `httpx` ยิง JSON Endpoint ตรงก่อน → หากติดตรวจ TLS/JA3 Fingerprint บนเว็บที่เราได้รับสิทธิ์ใช้ `curl_cffi` → หากต้องรัน Worker หลายสิบโปรเซสบน VPS RAM น้อย พิจารณาคอมไพล์ด้วย Go (`Colly`) หรือ Rust (`reqwest`)"],courseAngle:"โค้ดตัวอย่างในคอร์สส่วนใหญ่มักใช้ `requests.get()` แบบไม่มี Timeout และไม่มี Retry พอเอาไปรันจริงบน VPS ข้ามคืนจะค้างหรือโดน 429 แบนทันที",aiCapability:"full",aiCapabilityNote:"AI เขียน Python `httpx` Client พร้อม Unit Test และ Retry Logic ได้ระดับดีเยี่ยม หากเราระบุเงื่อนไข Timeout, Rate Limit และโครงสร้าง Pagination ชัดเจน",tools:[{name:"python-httpx",purpose:"Async + HTTP/2 Client มาตรฐานยุคใหม่ของ Python",url:"https://www.python-httpx.org/"},{name:"curl_cffi (TLS/HTTP2 Impersonation)",purpose:"HTTP Client ภาษา Python ที่จำลอง TLS Fingerprint เหมือนเบราว์เซอร์จริงสำหรับงานทดสอบที่ได้รับอนุญาต",url:"https://github.com/lexiforest/curl_cffi"},{name:"httpx GitHub Repository",purpose:"ซอร์สโค้ด, ตัวอย่าง Custom Transport และ Mock Testing",url:"https://github.com/encode/httpx"}],codeExample:{title:"Python httpx Async Client พร้อม Pagination + Exponential Backoff",language:"python",code:`import asyncio
import random
from typing import Any, AsyncIterator
import httpx

class ResilientApiClient:
    def __init__(self, base_url: str, token: str, max_retries: int = 3) -> None:
        self.max_retries = max_retries
        self._client = httpx.AsyncClient(
            base_url=base_url,
            http2=True,
            timeout=httpx.Timeout(connect=5.0, read=15.0, write=10.0, pool=5.0),
            headers={"Authorization": f"Bearer {token}", "Accept": "application/json"},
        )

    async def request_json(self, method: str, path: str, **kwargs: Any) -> dict[str, Any]:
        for attempt in range(self.max_retries + 1):
            try:
                res = await self._client.request(method, path, **kwargs)
                if res.status_code in {429, 502, 503, 504} and attempt < self.max_retries:
                    retry_after = float(res.headers.get("Retry-After", 0))
                    delay = max(retry_after, (2 ** attempt) + random.uniform(0.1, 0.6))
                    await asyncio.sleep(delay)
                    continue
                res.raise_for_status()
                return res.json()
            except httpx.TransportError:
                if attempt >= self.max_retries:
                    raise
                await asyncio.sleep((2 ** attempt) + random.uniform(0.1, 0.5))
        raise RuntimeError("Exhausted retries")

    async def iter_paginated(self, path: str, max_pages: int = 50) -> AsyncIterator[dict[str, Any]]:
        cursor: str | None = None
        for _ in range(max_pages):
            params = {"limit": 50, **({"cursor": cursor} if cursor else {})}
            data = await self.request_json("GET", path, params=params)
            for item in data.get("items", []):
                yield item
            cursor = data.get("next_cursor")
            if not cursor:
                break

    async def close(self) -> None:
        await self._client.aclose()`,explanation:"โค้ดนี้รองรับ HTTP/2, อ่าน `Retry-After` อัตโนมัติ, ใส่ Jitter กัน Thundering Herd และจำกัดจำนวนหน้าด้วย `max_pages`"},warnings:["ห้าม Retry อัตโนมัติกับคำสั่งที่เปลี่ยนสถานะข้อมูล (เช่น `POST /orders` หรือตัดเงิน) เว้นแต่ API รองรับ `Idempotency-Key` ชัดเจน","เคารพ Rate Limit ของ API ปลายทางเสมอ การยิงขนานสูงเกินโควตาจะทำให้ IP หรือ API Key ถูกบล็อกถาวร"],references:[{title:"Python HTTPX Async & Timeout Guide",url:"https://www.python-httpx.org/",type:"docs",lang:"EN",note:"คู่มือการตั้งค่า Timeout, Limits และ AsyncClient อย่างถูกต้อง"},{title:"encode/httpx on GitHub",url:"https://github.com/encode/httpx",type:"github",lang:"EN",note:"ซอร์สโค้ดและ Issues ของ httpx"},{title:"OWASP API4: Unrestricted Resource Consumption",url:"https://owasp.org/www-project-api-security/",type:"docs",lang:"EN",note:"ทำความเข้าใจกลไก Rate Limiting และเหตุผลที่ API บังคับใช้ 429"}]}]},{id:"module-3",number:3,slug:"android-apk-mobile-traffic",title:"วิเคราะห์ Android APK & Mobile Traffic (Static + Dynamic Lab)",shortTitle:"Android APK & Mobile",subtitle:"เรียนรู้โครงสร้างไฟล์ APK ด้วย JADX-GUI, การตั้งค่า Emulator + HTTP Toolkit และภาพรวม Dynamic Instrumentation ด้วย Frida สำหรับงาน QA & Security Research ที่ได้รับอนุญาต",phase:"analyze",difficulty:"ขั้นสูง",estimatedHours:"6–8 ชม.",iconName:"Smartphone",overview:"การวิเคราะห์แอปมือถือมี 2 มิติหลักคือ Static Analysis (อ่านโครงสร้างโค้ดและไฟล์ Config จาก APK โดยไม่ต้องรันแอป) และ Dynamic Analysis (ดูพฤติกรรมและ Network Traffic ขณะรันใน Emulator) บทนี้ปูพื้นฐานมาตรฐาน OWASP MASTG พร้อมความจริงเรื่องเกราะป้องกัน (Anti-Tamper, Native Obfuscation, Signature Rotation) ของแพลตฟอร์มใหญ่",coursePromise:'โฆษณาคอร์สชอบเคลมว่า "แกะแอป TikTok/Shopee/LINE ด้วย AI แล้วดึง API ลับมาปั่นบอทได้ไม่อั้น"',realityCheck:"แอปขนาดใหญ่ยุคใหม่เขียนตัวสร้าง Signature ด้วย Native C/C++ (`.so`) ที่ผ่าน Obfuscation + VM Protection และเปลี่ยนสูตรทุก 2–4 สัปดาห์ การแกะเพื่อใช้งานเชิงพาณิชย์โดยไม่ได้รับอนุญาตนอกจากผิด ToS/กฎหมายแล้ว ยังพังตลอดเวลา ทักษะบทนี้จึงคุ้มค่าที่สุดเมื่อใช้ทำ Security Audit แอปตัวเอง, QA และงานวิจัยที่ได้รับอนุญาต",lessons:[{id:"m3-l1",title:"Static Analysis ด้วย JADX-GUI: อ่าน AndroidManifest, Endpoints & Strings",summary:"แตกโครงสร้างไฟล์ APK เพื่อตรวจสิทธิ์การทำงาน (Permissions), Network Security Config, Base URL และโครงสร้าง Retrofit/OkHttp API",howItWorks:["เปิดไฟล์ `.apk` (ของแอปที่คุณพัฒนาเองหรือได้รับอนุญาตทดสอบ เช่น แอปฝึกจาก OWASP) ด้วย **JADX-GUI** เพื่อ Decompile Dalvik bytecode (`.dex`) เป็นโค้ด Java ที่อ่านได้","เริ่มตรวจจาก `AndroidManifest.xml` เสมอ เพื่อดู `package`, `android:networkSecurityConfig`, `uses-permission`, Deep Links และ Exported Activities/Services","ใช้ Text Search ใน JADX ค้นหาคำสำคัญ เช่น `https://`, `Retrofit`, `OkHttpClient`, `@POST`, `@GET` หรือไฟล์ `res/values/strings.xml` เพื่อทำแผนที่ API ของแอป","สังเกตผลของ ProGuard/R8 Obfuscation (ชื่อคลาสสั้นๆ เช่น `a.b.c`) — ในกรณีที่โค้ดถูกย่อชื่อ ให้ยึดจาก String Constant, Annotation และ JSON Field Name (`@SerializedName`) แทนชื่อเมธอด"],courseAngle:"คอร์ส 99,000 มักสาธิตการเปิด JADX บนแอปตัวอย่างที่ไม่ได้ Obfuscate เพื่อให้ดูเหมือนแกะง่ายมาก แต่พอเจอแอปจริงที่มี Native `.so` และ R8 หลายชั้น คนเรียนจะไปต่อไม่ได้ถ้าไม่เข้าใจโครงสร้าง Android จริง",aiCapability:"partial",aiCapabilityNote:"AI ช่วยอธิบายโค้ด Java ที่ Decompile ออกมา, แกะโครงสร้าง Retrofit Interface และตรวจหาจุดอ่อนตาม OWASP MASVS ได้ดีมาก แต่ต้องให้มนุษย์ใช้ JADX ค้นหาและคัดเฉพาะคลาสที่เกี่ยวข้องส่งให้ (และต้องเป็นแอปที่มีสิทธิ์วิเคราะห์)",tools:[{name:"JADX (skylot/jadx)",purpose:"Decompiler มาตรฐานสำหรับแปลง Android DEX/APK เป็น Java Source Code",url:"https://github.com/skylot/jadx"},{name:"OWASP MASTG",purpose:"คู่มือมาตรฐานโลกสำหรับการตรวจวิเคราะห์ความปลอดภัยแอป Android/iOS",url:"https://mas.owasp.org/MASTG/"}],codeExample:{title:"ใช้ jadx CLI แตกโค้ดเพื่อตรวจหา API Annotation และ Network Config ใน Lab",language:"bash",code:`# 1. Decompile APK ตัวอย่างใน Lab (เช่น OWASP UnCrackable / แอปของเราเอง)
jadx -d ./out_jadx ./sample-debug.apk

# 2. ตรวจไฟล์ AndroidManifest.xml และ Network Security Config
grep -rn "networkSecurityConfig" ./out_jadx/resources/

# 3. ค้นหา Retrofit Endpoint Annotations (@GET / @POST) เพื่อทำเอกสาร API Audit
grep -rnE "@(GET|POST|PUT|DELETE)\\(" ./out_jadx/sources/ | head -n 30`,explanation:"การรัน `jadx` ผ่าน CLI ร่วมกับ `grep` ช่วยให้ Audit หา Endpoint และตรวจว่าไม่มี Hardcoded Secret หลุดอยู่ในแอปของเราเองก่อนขึ้น Play Store"},warnings:["วิเคราะห์เฉพาะ APK ที่คุณเป็นเจ้าของ, แอป Open-Source/Lab (เช่น OWASP MSTG Hacking Playground) หรือแอปที่ได้รับอนุญาตเป็นลายลักษณ์อักษรในโครงการ Bug Bounty / Pentest เท่านั้น","อย่าดาวน์โหลดไฟล์ APK จากเว็บเถื่อนมารันบนเครื่องหลัก เพราะมักแฝง Malware — ใช้เฉพาะใน Emulator แยกต่างหาก"],references:[{title:"JADX Official GitHub Repository",url:"https://github.com/skylot/jadx",type:"github",lang:"EN",note:"ดาวน์โหลด JADX-GUI และดูคู่มือ CLI Flags ทั้งหมด"},{title:"OWASP MASTG (Mobile Application Security Testing Guide)",url:"https://mas.owasp.org/MASTG/",type:"docs",lang:"EN",note:"ตำรามาตรฐานฟรีสำหรับ Android Static & Dynamic Analysis"},{title:"LaurieWired YouTube Channel (Android & Mobile Reverse Engineering)",url:"https://www.youtube.com/@lauriewired",type:"youtube",lang:"EN",note:"ช่องคุณภาพสูงสอน Android Internals, APK Analysis และ Reverse Engineering"}]},{id:"m3-l2",title:"ตรวจ Mobile Traffic บน Android Studio Emulator + HTTP Toolkit",summary:"วิธีตั้งค่า Android Emulator สำหรับงาน QA/Debugging และเข้าใจกลไก Android Network Security Configuration ที่คุมการเชื่อถือ CA Certificate",howItWorks:["สร้าง Virtual Device (AVD) ใน **Android Studio Emulator** โดยเลือก System Image แบบ **Google APIs** (ไม่ล็อกเท่า Play Store Image) สำหรับใช้ใน Lab ทดสอบแอปของตัวเอง","ทำความเข้าใจ `res/xml/network_security_config.xml` ตั้งแต่ Android 7.0 (API 24) ขึ้นไป: โดยค่าเริ่มต้น แอปจะไม่เชื่อถือ User-Installed CA Certificate เว้นแต่เราตั้งค่า `<debug-overrides>` ไว้ใน Debug Build ของแอปเอง","เชื่อมต่อ Emulator ผ่าน ADB (`adb devices`) แล้วเปิด **HTTP Toolkit -> Android Device via ADB** เพื่อดู HTTPS Traffic ของแอป Debug Build แบบเรียลไทม์","ตรวจสอบ Header, Payload, Compression (gzip/br), และ Protobuf/JSON Response เพื่อตรวจ Bug หรือเช็กว่าแอปไม่ได้ส่งข้อมูลอ่อนไหวแบบ Cleartext (`http://`)"],courseAngle:"คอร์สส่วนใหญ่มักข้ามเรื่อง `network_security_config.xml` และ Android API Level ทำให้ผู้เรียนเปิด Proxy แล้วไม่เห็น Traffic ขึ้นเลย (เจอแต่ TLS Handshake Error)",aiCapability:"partial",aiCapabilityNote:"AI ช่วยเขียนไฟล์ `network_security_config.xml`, ช่วยแก้คำสั่ง `adb` และอธิบาย Error ของ TLS Handshake ได้ แต่การรัน Emulator และกดอนุญาตบนเครื่องจำลองต้องทำด้วยตัวเอง",tools:[{name:"Android Studio Emulator",purpose:"จำลองอุปกรณ์ Android สำหรับรัน Debug Build และทดสอบ Network",url:"https://developer.android.com/studio/run/emulator"},{name:"Android Network Security Config Docs",purpose:"เอกสารทางการเรื่องการตั้งค่า Trust Anchors และ `<debug-overrides>`",url:"https://developer.android.com/privacy-and-security/security-config"},{name:"HTTP Toolkit",purpose:"ดักดู HTTPS Traffic จาก Android Emulator ผ่าน ADB ได้ในคลิกเดียว",url:"https://httptoolkit.com/"}],codeExample:{title:"ตัวอย่าง network_security_config.xml สำหรับ Debug Build ของแอปที่เราพัฒนาเอง",language:"xml",code:`<?xml version="1.0" encoding="utf-8"?>
<network-security-config>
    <!-- Production: บังคับ HTTPS เท่านั้น และเชื่อถือเฉพาะ System CA -->
    <base-config cleartextTrafficPermitted="false">
        <trust-anchors>
            <certificates src="system" />
        </trust-anchors>
    </base-config>

    <!-- Debug Build เท่านั้น: อนุญาตให้ QA/Dev ใช้ Proxy CA ในการตรวจ Traffic -->
    <debug-overrides>
        <trust-anchors>
            <certificates src="user" />
        </trust-anchors>
    </debug-overrides>
</network-security-config>`,explanation:"แนวทางที่ถูกต้องตามมาตรฐาน Google: อนุญาต User CA เฉพาะใน `<debug-overrides>` เพื่อไม่ให้ลดความปลอดภัยของแอปเวอร์ชัน Production"},warnings:['ห้ามใส่ `<certificates src="user" />` ไว้ใน `<base-config>` ของแอป Production เด็ดขาด เพราะจะทำให้ผู้ใช้แอปเสี่ยงถูกดักฟังบน Wi-Fi สาธารณะ',"การตั้งค่า Proxy ใน Emulator ควรใช้เฉพาะในเครื่อง Lab ไม่ควรล็อกอินบัญชีส่วนตัวสำคัญไว้ใน Emulator ทดสอบ"],references:[{title:"Android Developers: Network Security Configuration",url:"https://developer.android.com/privacy-and-security/security-config",type:"docs",lang:"EN",note:"คู่มือทางการจาก Google เรื่อง Trust Anchors, Pinning และ Debug Overrides"},{title:"Android Studio Emulator Official Guide",url:"https://developer.android.com/studio/run/emulator",type:"docs",lang:"EN",note:"วิธีสร้าง AVD, ตั้งค่า Network Proxy และใช้งาน ADB"},{title:"OWASP MASTG: Testing Network Communication",url:"https://mas.owasp.org/MASTG/",type:"docs",lang:"EN",note:"เช็กลิสต์มาตรฐานสำหรับทดสอบความปลอดภัยการรับส่งข้อมูลบนมือถือ"}]},{id:"m3-l3",title:"Dynamic Instrumentation ด้วย Frida (Authorized QA/Security) & ความจริงเรื่อง Anti-Tamper",summary:"เข้าใจหลักการทำงานของ Frida สำหรับตรวจพฤติกรรมแอปขณะรันในงาน Security Audit และเหตุผลที่การแกะแอปแพลตฟอร์มใหญ่ทำเป็นระบบระยะยาวไม่ได้จริง",howItWorks:["ทำความเข้าใจสถาปัตยกรรม Frida: มี `frida-server` รันอยู่ในอุปกรณ์ทดสอบ (Emulator/Lab Device) และฝั่งเครื่องเราสั่งงานผ่าน `frida` CLI หรือ Python API เพื่อส่ง JavaScript เข้าไป Inspect เมธอดในหน่วยความจำขณะรัน","ในงาน Authorized Mobile QA / Pentest ใช้ Frida เพื่อตรวจเช็กว่าแอปของเรามีการเก็บข้อมูลลับลง Log หรือส่งข้อมูลผิดปกติหรือไม่ (Tracing Method Calls & Arguments) ตามแนวทาง OWASP MASTG","เข้าใจกลไกป้องกันของแอปยุคใหม่ (Anti-Tamper & Resilience): แอปการเงินและ Social/E-Commerce ใหญ่ๆ ใช้ทั้ง Play Integrity API, Root/Frida Detection, Certificate Pinning ระดับ Native C++ และ Dynamic Request Signing (`X-Gorgon`, `X-Argus` ฯลฯ)","ประเมินความคุ้มค่าเชิงวิศวกรรม: แค่แอปอัปเดตเวอร์ชันใหม่ 1 ครั้ง Offset และสูตร Sign ก็เปลี่ยนหมด ทำให้บอทที่พึ่งพาการแกะแอปพังทันที นี่คือเหตุผลที่ระบบธุรกิจจริงต้องสร้างบน Official API","ต่อยอดสู่ Native Binary & Protocol Lab (แนวทางจาก 100 ช่องสาย APK/RE): เมื่อเจอโค้ด C/C++ (`.so`) ที่ JADX อ่านไม่ได้ นักวิจัยจะใช้ **Ghidra** หรือ **Radare2 (`r2ai`)** ตรวจ Decompile ระดับ ARM/Assembly ร่วมกับ **Objection** และ **Wireshark** เพื่อวิเคราะห์โปรโตคอล TCP/WebSocket ในแอป Lab อย่าง OWASP UnCrackable"],courseAngle:'คอร์สราคาสูงมักใช้คำว่า "Hook Frida แป๊บเดียวก็เห็นทุกอย่าง" เป็นจุดขาย แต่ไม่ได้บอกความจริงเรื่อง Play Integrity, Native Obfuscation และความเสี่ยงโดนแบนบัญชี/ฟ้องร้องเมื่อนำไปใช้กับแพลตฟอร์มบุคคลที่สาม',aiCapability:"human-only",aiCapabilityNote:"AI ระดับ Cloud จะปฏิเสธการเขียนสคริปต์เจาะ/Bypass ระบบป้องกันของแอปบุคคลที่สามตามนโยบายความปลอดภัย และ AI ไม่สามารถควบคุม Emulator หรือแกะ Native Binary แบบ Real-time แทนนักวิจัยได้",tools:[{name:"Frida Official Docs",purpose:"Dynamic Instrumentation Toolkit สำหรับงาน Mobile QA และ Security Research ที่ได้รับอนุญาต",url:"https://frida.re/docs/"},{name:"Ghidra SRE (NSA)",purpose:"Software Reverse Engineering Suite โอเพนซอร์สสำหรับวิเคราะห์ไฟล์ Binary และ `.so` Native Library",url:"https://ghidra-sre.org/"},{name:"Frida GitHub",purpose:"ซอร์สโค้ดและ Release ของ frida-tools / frida-server",url:"https://github.com/frida/frida"},{name:"OWASP MASTG GitHub",purpose:"ตัวอย่างการทดสอบและแนวทางป้องกันแอป (Resilience / Anti-Tampering)",url:"https://github.com/OWASP/mastg"}],codeExample:{title:"ตัวอย่าง Frida Trace แบบ Read-Only เพื่อตรวจ Log การเรียกเมธอดในแอป Lab ของตัวเอง",language:"javascript",code:`// ใช้สำหรับตรวจสอบพฤติกรรมแอปของเราเอง (Authorized QA / Security Audit)
Java.perform(function () {
  var TargetService = Java.use("com.example.myapp.network.ApiLogger");

  // บันทึกเฉพาะชื่อ Endpoint เพื่อเช็กว่าไม่มีการส่ง PII รั่วไหลใน Debug Lab
  TargetService.logRequest.implementation = function (endpoint, statusCode) {
    console.log("[AUDIT] Endpoint=" + endpoint + " | Status=" + statusCode);
    return this.logRequest(endpoint, statusCode);
  };
});`,explanation:"ตัวอย่างนี้แสดงแนวคิด Dynamic Tracing แบบไม่ดัดแปลงระบบป้องกัน ใช้ตรวจสอบการทำงานจริงของแอปที่เราพัฒนาหรือได้รับอนุญาตทดสอบ"},warnings:["ห้ามใช้ Frida กับแอปธนาคาร, แอปโซเชียล หรือแอปบุคคลที่สามโดยไม่ได้รับอนุญาตเป็นลายลักษณ์อักษร (อาจเข้าข่ายละเมิด ToS และกฎหมายคอมพิวเตอร์)","อย่าสร้างโมเดลธุรกิจหรือรับจ้างทำระบบที่พึ่งพาการ Bypass Anti-Tamper เพราะเมื่อแพลตฟอร์มอัปเดตเวอร์ชัน ระบบจะล่มทันทีและไม่สามารถรับประกัน SLA ให้ลูกค้าได้"],references:[{title:"Frida Official Documentation",url:"https://frida.re/docs/",type:"docs",lang:"EN",note:"เอกสารทางการของ Frida สำหรับ Android, iOS และ Desktop"},{title:"OWASP MASTG (GitHub & Testing Guides)",url:"https://github.com/OWASP/mastg",type:"github",lang:"EN",note:"แนวทาง Mobile Security Testing และมาตรฐานการป้องกันแอป"},{title:"LaurieWired YouTube Channel",url:"https://www.youtube.com/@lauriewired",type:"youtube",lang:"EN",note:"อธิบายสถาปัตยกรรม Android Native, JNI และ Reverse Engineering เชิงลึก"}]}]},{id:"module-4",number:4,slug:"api-bot-automation",title:"สร้างบอทและระบบ Automation ผ่าน API อย่างยั่งยืน",shortTitle:"Bot & API Automation",subtitle:"ออกแบบระบบ Automation ระดับ Production ด้วย Official APIs, FastAPI + Worker Queue (Redis), Self-Hosted n8n และ Playwright/CDP Hybrid สำหรับโปรไฟล์ที่เราเป็นเจ้าของ",phase:"build",difficulty:"กลาง",estimatedHours:"6–8 ชม.",iconName:"Bot",overview:"การเขียนสคริปต์รันครั้งเดียวจบต่างจากการสร้างระบบ Automation ที่รันได้ทุกวันโดยไม่ล่ม บทนี้พาเทียบ Official APIs (TikTok, Shopee, Meta) กับความเสี่ยงของ Private API แล้วลงมือวางสถาปัตยกรรม Backend ด้วย FastAPI + Queue + Redis รวมถึงการใช้ n8n และ Playwright/CDP อย่างถูกวิธีและปลอดภัย",coursePromise:'คอร์สมักสอนให้สร้าง "บอทยิง API ลับ" ที่เคลมว่าทำได้เร็วกว่า ไม่ต้องขออนุมัติ App Review และเปิดได้หลายร้อยบัญชีพร้อมกัน',realityCheck:"ระบบที่อยู่รอดและทำเงินระยะยาวได้จริงใช้ **Official API เป็นแกนหลัก** (มี OAuth, Webhook, Rate Limit ชัดเจน ไม่โดนแบนยกแผง) ผสานกับ Worker Queue และใช้ Browser Automation (Playwright/CDP) เฉพาะงานหลังบ้านบนโปรไฟล์ของตัวเองที่ไม่มี Official API รองรับเท่านั้น",lessons:[{id:"m4-l1",title:"Official APIs (TikTok, Shopee, Meta) vs Private API: เลือกทางที่ไม่พังกลางทาง",summary:"เปรียบเทียบโครงสร้าง OAuth, App Review, Rate Limit และต้นทุนระยะยาวระหว่าง Official Developer APIs กับ Private/Unofficial APIs",howItWorks:["**TikTok Content Posting API**: ใช้ OAuth 2.0 สำหรับโพสต์วิดีโอ/รูปภาพแบบถูกกฎ ต้องสมัคร Developer Account และผ่าน Audit/App Review หากต้องการโพสต์แบบ Public (Sandbox ใช้ทดสอบแบบ Private/Self-only ได้ทันที)","**Shopee Open Platform**: ใช้ Partner ID + Partner Key + HMAC-SHA256 Signature ต่อทุก Request เพื่อจัดการสินค้า, ออเดอร์ และคลังสินค้าอย่างเป็นทางการ ไม่เสี่ยงร้านโดนแบน","**Meta Graph API**: ใช้ App Token / Page Access Token + Webhook สำหรับจัดการเพจ, IG, Ads Insights และแชท ต้องตั้งค่า Permissions และ Business Verification ตาม Scope ที่ใช้","กฎเหล็กการตัดสินใจ: ถ้ามี Official API ให้ใช้ Official API เสมอ เก็บ `access_token` และ `refresh_token` เข้ารหัสใน Database, ใช้ Redis Lock กัน 2 Job รีเฟรช Token ชนกัน (เพราะ Rotating Refresh Token จะทำให้ตัวที่สองพังทันที) และหากเจอ `invalid_grant` ให้หยุดงานแล้วส่ง Alert แจ้งมนุษย์ ไม่ใช่ Retry วนซ้ำ"],courseAngle:"คอร์สสายเทามักเลี่ยงการสอน Official API เพราะต้องรอ App Review และอ่านเอกสาร OAuth/HMAC จึงหันไปสอน Private API แทน ซึ่งทำให้ผู้เรียนเสียเวลาแก้บอทพังและเสี่ยงเสียบัญชีธุรกิจจริง",aiCapability:"partial",aiCapabilityNote:"AI เขียนโค้ด OAuth 2.0, HMAC-SHA256 Signing และ Webhook Handler ตามเอกสาร Official API ได้แม่นยำมาก แต่การสมัคร Developer Account, ยืนยันตัวตนธุรกิจ และการส่ง App Review มนุษย์ต้องทำเอง 100%",tools:[{name:"TikTok Content Posting API",purpose:"API ทางการสำหรับอัปโหลดและเผยแพร่คอนเทนต์ไปยังบัญชี TikTok ที่อนุญาต",url:"https://developers.tiktok.com/doc/content-posting-api-overview"},{name:"Shopee Open Platform",purpose:"API ทางการสำหรับจัดการร้านค้า ออเดอร์ สต๊อก และขนส่งบน Shopee",url:"https://open.shopee.com"},{name:"Meta Graph API",purpose:"API ทางการสำหรับ Facebook Page, Instagram, Messenger และ Marketing API",url:"https://developers.facebook.com/docs/graph-api"}],codeExample:{title:"ตัวอย่างการสร้าง HMAC-SHA256 Signature ตามมาตรฐาน Official E-Commerce API (Shopee Style)",language:"python",code:`import hashlib
import hmac
import time

def build_signed_params(
    partner_id: int,
    partner_key: str,
    api_path: str,
    access_token: str,
    shop_id: int,
) -> dict[str, str | int]:
    timestamp = int(time.time())
    # รูปแบบ Base String มาตรฐาน: partner_id + path + timestamp + access_token + shop_id
    base_string = f"{partner_id}{api_path}{timestamp}{access_token}{shop_id}".encode("utf-8")
    sign = hmac.new(partner_key.encode("utf-8"), base_string, hashlib.sha256).hexdigest()

    return {
        "partner_id": partner_id,
        "timestamp": timestamp,
        "access_token": access_token,
        "shop_id": shop_id,
        "sign": sign,
    }`,explanation:"Official API ส่วนใหญ่ใช้ OAuth 2.0 ร่วมกับ HMAC-SHA256 ซึ่งมีเอกสารชัดเจนและเสถียร ไม่ต้องเดาหรือแกะสูตร Signature ใหม่ทุกเดือน"},warnings:["อย่าเก็บ `partner_key`, `client_secret` หรือ `access_token` ไว้ในโค้ดหรือ Git Repository — ใช้ `.env` หรือ Secret Manager เสมอ","วางแผนเวลาสำหรับ App Review ของ TikTok/Meta ล่วงหน้า 1–2 สัปดาห์ และเตรียม Privacy Policy + Demo Video ให้ครบ"],references:[{title:"TikTok Content Posting API Overview",url:"https://developers.tiktok.com/doc/content-posting-api-overview",type:"docs",lang:"EN",note:"เอกสารทางการสำหรับการโพสต์วิดีโอ/รูปภาพและขั้นตอน Audit"},{title:"Shopee Open Platform Portal",url:"https://open.shopee.com",type:"docs",lang:"EN",note:"เอกสาร OAuth, HMAC Signing และ API สำหรับร้านค้า Shopee"},{title:"Meta Graph API Documentation",url:"https://developers.facebook.com/docs/graph-api",type:"docs",lang:"EN",note:"คู่มือทางการของ Meta Graph API, Webhooks และ Access Tokens"}]},{id:"m4-l2",title:"ออกแบบ Bot Backend: FastAPI + httpx + APScheduler / Celery + Redis",summary:"แยก Web API ออกจาก Background Worker เพื่อรับ Webhook, ตั้งเวลารันงาน และจัดการคิวงานจำนวนมากโดยไม่บล็อกเซิร์ฟเวอร์",howItWorks:["ใช้ **FastAPI** เป็นตัวรับคำสั่งจาก Dashboard และรับ Webhook จากแพลตฟอร์ม (ตอบ `200 OK` กลับภายในไม่กี่มิลลิวินาที แล้วโยนงานหนักเข้า Queue ทันที)","ใช้ **Redis** เป็น Message Broker และเก็บ State เช่น Rate-Limit Counter, Idempotency Key (กันรันซ้ำเมื่อ Webhook ยิงมา 2 รอบ) และ Distributed Lock","เลือกตัวจัดการงานตามขนาดระบบ: งานตั้งเวลาขนาดเล็ก–กลางใช้ **APScheduler** (ต้องรันเพียง 1 Replica หรือครอบด้วย Redis Lock เพื่อกันยิงงานซ้ำ เก็บเวลาเป็น UTC และแสดงผลเป็น `Asia/Bangkok`) ส่วนงานหนักที่ต้อง Retry ข้าม Worker หลายตัวใช้ **Celery + Redis** โดยทุก Task ต้องเป็น Idempotent เพื่อกันโพสต์ซ้ำตอน Retry","ออกแบบ **Dead-Letter Queue (DLQ)** และ Alert แจ้งเตือน (LINE/Telegram/Slack) เมื่อ Job ล้มเหลวครบโควตา Retry เพื่อให้ทีมรู้ตัวก่อนลูกค้าทัก"],courseAngle:"สคริปต์ที่สอนกันทั่วไปมักเขียน `while True: time.sleep(60)` ไว้ในไฟล์เดียว ซึ่งพอเกิด Exception หรือ VPS รีบูต งานทั้งหมดจะหยุดเงียบๆ โดยไม่มีใครรู้และไม่มีบันทึกย้อนหลัง",aiCapability:"full",aiCapabilityNote:"AI ออกแบบและเขียนโค้ด FastAPI + Celery/APScheduler + Redis รวมถึง Dockerfile และ Pytest ได้ครบวงจร เมื่อเรากำหนด Schema ของ Job และเงื่อนไข Retry ชัดเจน",tools:[{name:"FastAPI",purpose:"Python Web Framework ความเร็วสูง มี OpenAPI Docs อัตโนมัติ เหมาะทำ API & Webhook Receiver",url:"https://fastapi.tiangolo.com"},{name:"Celery",purpose:"Distributed Task Queue สำหรับรัน Background Jobs พร้อม Retry และ Rate Limit",url:"https://docs.celeryq.dev/"},{name:"APScheduler",purpose:"ไลบรารีตั้งเวลารันงาน (Cron/Interval) สำหรับ Python Backend ขนาดกะทัดรัด",url:"https://apscheduler.readthedocs.io/"},{name:"Redis Docs",purpose:"In-memory Store สำหรับทำ Queue Broker, Cache และ Idempotency Lock",url:"https://redis.io/docs/"}],codeExample:{title:"FastAPI Webhook Receiver: ตรวจ HMAC-SHA256 จาก Raw Body + กัน Replay + Redis Idempotency",language:"python",code:`import hashlib
import hmac
import os
import time
from fastapi import FastAPI, HTTPException, Header, Request
import redis.asyncio as redis

app = FastAPI(title="Automation Bot Backend")
rdb = redis.from_url(os.getenv("REDIS_URL", "redis://127.0.0.1:6379/0"), decode_responses=True)
WEBHOOK_SECRET = os.environ["WEBHOOK_SECRET"].encode("utf-8")

@app.post("/webhooks/orders", status_code=202)
async def receive_order_webhook(
    request: Request,
    x_signature: str = Header(..., alias="X-Signature"),
    x_timestamp: int = Header(..., alias="X-Timestamp"),
):
    # 1. กัน Replay Attack (ปฏิเสธ Request ที่เก่ากว่า 5 นาที)
    if abs(int(time.time()) - x_timestamp) > 300:
        raise HTTPException(status_code=401, detail="Expired webhook timestamp")

    # 2. คำนวณ HMAC-SHA256 จาก raw_body จริง (ห้ามคำนวณจาก JSON ที่ parse แล้ว)
    raw_body = await request.body()
    expected = hmac.new(WEBHOOK_SECRET, raw_body, hashlib.sha256).hexdigest()
    if not hmac.compare_digest(expected, x_signature):
        raise HTTPException(status_code=401, detail="Invalid HMAC signature")

    payload = await request.json()
    event_id = str(payload["event_id"])

    # 3. Idempotency Guard: ป้องกันการประมวลผล Event เดิมซ้ำภายใน 24 ชม.
    is_new = await rdb.set(f"evt:{event_id}", "queued", nx=True, ex=86400)
    if not is_new:
        return {"status": "duplicate_ignored", "event_id": event_id}

    # 4. ตอบ 202 เร็วแล้วโยนเข้า Redis Queue ให้ Worker ทำต่อ
    await rdb.rpush("queue:orders", raw_body.decode("utf-8"))
    return {"status": "accepted", "event_id": event_id}`,explanation:"คำนวณ HMAC จาก `raw_body` ด้วย `hmac.compare_digest` (กัน Timing Attack), เช็ก Timestamp กัน Replay, กันซ้ำด้วย `SET NX EX` แล้วตอบ 202 ทันที"},warnings:["ห้ามทำ Long-running Task (เช่น เรนเดอร์วิดีโอหรือยิง API 50 ครั้ง) ไว้ใน HTTP Request Handler โดยตรง เพราะจะทำให้ Webhook Timeout และแพลตฟอร์มส่งซ้ำไม่หยุด","ต้องตั้งค่า `maxmemory` และ Persistence (AOF/RDB) บน Redis ให้เหมาะสม ไม่งั้นเมื่อเซิร์ฟเวอร์รีสตาร์ท คิวงานที่ค้างอยู่จะหายหมด"],references:[{title:"FastAPI Official Documentation",url:"https://fastapi.tiangolo.com",type:"docs",lang:"EN",note:"คู่มือ FastAPI, Pydantic Validation และ Dependency Injection"},{title:"Celery Distributed Task Queue Docs",url:"https://docs.celeryq.dev/",type:"docs",lang:"EN",note:"การตั้งค่า Worker, Retry, Rate Limit และ Beat Scheduler"},{title:"APScheduler Documentation",url:"https://apscheduler.readthedocs.io/",type:"docs",lang:"EN",note:"คู่มือการตั้งเวลารัน Job ใน Python สำหรับระบบขนาดเล็ก–กลาง"},{title:"Redis Official Documentation",url:"https://redis.io/docs/",type:"docs",lang:"EN",note:"การใช้งาน Redis เป็น Queue, Cache และ Distributed Lock"}]},{id:"m4-l3",title:"Hybrid Automation: Self-Hosted n8n และ Playwright/CDP บน Real Profile ของเราเอง",summary:"เชื่อมงานหลายแพลตฟอร์มอย่างรวดเร็วด้วย n8n และใช้ Playwright ผ่าน Chrome DevTools Protocol (CDP) เฉพาะจุดที่ไม่มี Official API บนโปรไฟล์ที่เราเป็นเจ้าของ",howItWorks:["ใช้ **Self-Hosted n8n** (รันผ่าน Docker บน VPS) เป็นตัว Orchestrate งานที่เปลี่ยนบ่อย เช่น รับ Webhook -> เรียก FastAPI -> บันทึกลง Google Sheets/Supabase -> แจ้งเตือนเข้าแชท โดยไม่ต้องเขียน Boilerplate เองทั้งหมด","สำหรับหน้าเว็บหลังบ้านของเราเองที่ไม่มี Official API (เช่น ดาวน์โหลดรายงานประจำวันจากพอร์ทัลคู่ค้า) ใช้ **Playwright** เชื่อมต่อผ่าน **Chrome DevTools Protocol (CDP)** เข้ากับ Real Browser Profile ที่เราล็อกอินไว้เองแล้ว","ตั้งค่า Selector แบบทนทาน (`get_by_role`, `get_by_label`, `data-testid`) แทน XPath ยาวๆ ที่พังง่ายเมื่อเว็บเปลี่ยน Layout พร้อมเก็บ Screenshot & Trace ทุกครั้งที่ Step ล้มเหลว","ใส่ Human-in-the-Loop Gate เสมอเมื่อเจอ 2FA/OTP, CAPTCHA หรือการยืนยันธุรกรรมทางการเงิน — ห้ามปล่อยให้บอทพยายามวนลูปฝ่า Anti-Bot เพราะจะโดนล็อกบัญชีทันที"],courseAngle:"หลายคอร์สสอนให้ใช้ Headless Browser ปลอม Fingerprint หลายสิบโปรไฟล์เพื่อปั๊มแอคชัน ซึ่งเป็นแนวทางที่เปราะบางและเสี่ยงผิดกฎ แนวทางที่ยั่งยืนกว่าคือใช้ n8n + API เป็นหลัก และใช้ CDP เฉพาะโปรไฟล์จริงของธุรกิจเราเองในจังหวะที่เหมาะสม",aiCapability:"partial",aiCapabilityNote:"AI ช่วยออกแบบ Workflow JSON ของ n8n และเขียนสคริปต์ Playwright ได้ดีมาก แต่การล็อกอินโปรไฟล์จริงครั้งแรก, การผ่าน 2FA/CAPTCHA และการตรวจสอบ Selector บนหน้าเว็บจริง มนุษย์ต้องมีส่วนร่วม",tools:[{name:"n8n Self-Hosting Docs",purpose:"Workflow Automation แบบ Open/Fair-Code รันเองบน VPS ได้ไม่จำกัด Workflow",url:"https://docs.n8n.io/hosting/"},{name:"Playwright for Python",purpose:"Browser Automation สมัยใหม่ รองรับ Auto-wait, Trace Viewer และเชื่อมต่อ CDP",url:"https://playwright.dev/python/docs/intro"},{name:"Chrome DevTools Protocol (CDP)",purpose:"โปรโตคอลมาตรฐานสำหรับควบคุม Chrome Profile จริงแบบไม่สร้างโปรไฟล์ปลอม",url:"https://chromedevtools.github.io/devtools-protocol/"}],codeExample:{title:"เชื่อมต่อ Playwright เข้ากับ Chrome Profile จริงผ่าน CDP เพื่อทำงานหลังบ้านอัตโนมัติ",language:"python",code:`import asyncio
from playwright.async_api import async_playwright

async def export_daily_report(cdp_url: str = "http://127.0.0.1:9222") -> None:
    async with async_playwright() as p:
        # เชื่อมต่อเข้ากับ Chrome Profile ที่เราเป็นเจ้าของและล็อกอินไว้แล้ว
        browser = await p.chromium.connect_over_cdp(cdp_url)
        context = browser.contexts[0]
        page = await context.new_page()

        try:
            await page.goto("https://seller.example.com/reports", wait_until="domcontentloaded")
            # ใช้ Role-based Selector ที่ทนต่อการเปลี่ยน CSS Class
            export_btn = page.get_by_role("button", name="Export CSV")
            await export_btn.wait_for(timeout=15000)

            async with page.expect_download() as download_info:
                await export_btn.click()
            download = await download_info.value
            await download.save_as(f"./reports/{download.suggested_filename}")
            print("Saved report:", download.suggested_filename)
        finally:
            await page.close()

asyncio.run(export_daily_report())`,explanation:"การใช้ `connect_over_cdp` กับโปรไฟล์ที่เราใช้งานจริงช่วยลดปัญหาการต้องเก็บรหัสผ่านไว้ในสคริปต์ และใช้ `get_by_role` เพื่อให้สคริปต์ดูแลง่าย"},warnings:["ห้ามเปิดพอร์ต Remote Debugging (`9222`) ออกสู่ Public Network เด็ดขาด ต้องผูกไว้เฉพาะ `127.0.0.1` เท่านั้น","อย่าสั่งบอทคลิกข้าม CAPTCHA หรือทำ Action ถี่ผิดธรรมชาติ ให้ใส่ Human-in-the-Loop และเคารพข้อกำหนดการใช้งานของแพลตฟอร์มเสมอ"],references:[{title:"n8n Self-Hosting Official Documentation",url:"https://docs.n8n.io/hosting/",type:"docs",lang:"EN",note:"คู่มือติดตั้ง n8n บน Docker/VPS พร้อมตั้งค่า Queue Mode และ Reverse Proxy"},{title:"Playwright Python Documentation",url:"https://playwright.dev/python/docs/intro",type:"docs",lang:"EN",note:"คู่มือการใช้งาน Playwright, Locators, Downloads และ Trace Viewer"},{title:"Chrome DevTools Protocol Specification",url:"https://chromedevtools.github.io/devtools-protocol/",type:"docs",lang:"EN",note:"เอกสารมาตรฐาน CDP สำหรับควบคุมเบราว์เซอร์อย่างเป็นระบบ"},{title:"บริหารงานแบบคนไอที — n8n + LINE OA & AI Agent (TH)",url:"https://www.youtube.com/@noobitguy",type:"youtube",lang:"TH",note:"ช่องไทยสายปฏิบัติที่สอนเชื่อม n8n, Webhook และ AI Workflow เข้ากับระบบธุรกิจจริง"}]}]}],t=[{id:"module-5",number:5,slug:"admin-dashboard-auth",title:"สร้างระบบหลังบ้านและระบบล็อกอิน",shortTitle:"Admin & Auth",subtitle:"ออกแบบ Dashboard, ระบบสิทธิ์ RBAC, License Key และตารางติดตาม Job แบบ Production",phase:"build",difficulty:"กลาง",estimatedHours:"4–6 ชม.",iconName:"LayoutDashboard",overview:"เปลี่ยนสคริปต์บอทที่รันใน Terminal ให้กลายเป็นเว็บแอปหลังบ้านที่มีหน้ากดสั่งงาน ดูสถานะ ดู Log และควบคุมสิทธิ์ผู้ใช้งานได้จริง รองรับทั้งใช้งานเองในทีมและต่อยอดเป็น SaaS รายเดือน",coursePromise:"สร้างหน้าเว็บหลังบ้านสวยระดับ SaaS พร้อมระบบสมาชิกและขาย License Key ให้ลูกค้าใช้งานได้ทันทีด้วย AI",realityCheck:"AI เขียน UI และ CRUD API ได้เร็วมาก แต่การออกแบบ Security Boundary (การตรวจสิทธิ์ฝั่ง Server, ป้องกัน IDOR, เก็บ Password Hash และโครงสร้างฐานข้อมูลที่ scale ได้) มนุษย์ต้องตรวจและกำหนด Spec ให้ชัด ไม่งั้นเสี่ยงข้อมูลลูกค้ารั่ว",lessons:[{id:"m5-l1",title:"สถาปัตยกรรม Admin Dashboard (React / Next.js + FastAPI)",summary:"แยก Frontend กับ Backend API ให้ชัด เพื่อให้ขยายเป็นเว็บ มือถือ PWA หรือบอท Telegram ที่ยิงเข้า API ชุดเดียวกันได้",howItWorks:["ออกแบบสถาปัตยกรรมแบบ API-First: ให้ FastAPI (หรือ Express) เป็นแกนกลางจัดการฐานข้อมูลและสั่งงาน Worker ส่วน React / Next.js ทำหน้าที่เป็นหน้าจอควบคุมเท่านั้น","กำหนด Contract ของ API ล่วงหน้าเป็น JSON Schema / OpenAPI (`/api/jobs`, `/api/bots`, `/api/logs`) แล้วส่งให้ AI สร้างทั้งฝั่ง Backend และ TypeScript Frontend จากสเปกเดียวกัน",'ตั้งค่า CORS (`CORSMiddleware`) ให้รับเฉพาะโดเมนของหน้า Admin ที่อนุญาต ไม่ใช้ `allow_origins=["*"]` คู่กับ `allow_credentials=True` ใน Production',"ใช้ Polling แบบมีระยะเวลา (เช่นทุก 5 วินาที) หรือ Server-Sent Events (SSE) สำหรับอัปเดตสถานะบอทแบบเรียลไทม์ โดยไม่ทำให้ฐานข้อมูลโหลดหนัก"],courseAngle:"คอร์สราคาแพงมักโชว์หน้า Dashboard สำเร็จรูปที่กดปุ่มแล้วบอทวิ่ง แต่ไม่ค่อยอธิบายการแยก Process ระหว่าง Web API กับ Background Worker ทำให้เวลาบอทค้าง หน้าเว็บล่มตามไปด้วย",aiCapability:"full",aiCapabilityNote:"AI สร้างหน้า React/Next.js Admin + FastAPI endpoints ได้ดีมาก หากเราส่ง OpenAPI schema และตารางฐานข้อมูลให้ชัดตั้งแต่แรก",tools:[{name:"FastAPI",purpose:"Backend API ภาษา Python พร้อมเอกสาร OpenAPI อัตโนมัติ",url:"https://fastapi.tiangolo.com/"},{name:"Next.js",purpose:"React Framework สำหรับสร้างหน้า Admin Dashboard และ SSR",url:"https://nextjs.org/docs"}],codeExample:{title:"โครงสร้าง FastAPI Backend + CORS + Protected Route พื้นฐาน",language:"python",code:`from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os

app = FastAPI(title="Automation Control API", version="1.0.0")

ALLOWED_ORIGINS = os.getenv("ALLOWED_ORIGINS", "http://localhost:5173").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE"],
    allow_headers=["Authorization", "Content-Type"],
)

@app.get("/api/health")
def health_check():
    return {"status": "ok", "service": "automation-api"}`,explanation:"ตั้งค่า CORS จากตัวแปรสภาพแวดล้อมเพื่อเปลี่ยนโดเมนได้ง่ายเมื่อขึ้น VPS และแยก API ออกเป็นชั้นเดียวกับที่ Dashboard และ Telegram Bot จะเรียกใช้ร่วมกัน"},warnings:["ห้ามรันงาน Automation ที่ใช้เวลานาน (เกิน 5 วินาที) ตรงๆ ใน HTTP Request Handler เพราะจะทำให้ Request Timeout และบล็อกผู้ใช้คนอื่น","ห้ามส่ง API Key ของแพลตฟอร์มภายนอกกลับไปเก็บใน LocalStorage ของเบราว์เซอร์เด็ดขาด"],references:[{title:"FastAPI Official Documentation",url:"https://fastapi.tiangolo.com/",type:"docs",lang:"EN",note:"คู่มือหลัก FastAPI ตั้งแต่ Routing, Dependency Injection จนถึง Security"},{title:"Next.js Official Documentation",url:"https://nextjs.org/docs",type:"docs",lang:"EN",note:"คู่มือ App Router และการทำหน้า Dashboard"},{title:"KongRuksiam Official — สอนสร้างเว็บ React / Full-Stack ภาษาไทย",url:"https://www.youtube.com/@KongRuksiamOfficial",type:"youtube",lang:"TH",note:"ปูพื้นฐาน React, Node.js, REST API และฐานข้อมูลเป็นภาษาไทยเข้าใจง่าย"}]},{id:"m5-l2",title:"ระบบล็อกอิน JWT / Supabase Auth, RBAC และ License Key สำหรับ SaaS",summary:"ยืนยันตัวตนผู้ใช้งาน แยกสิทธิ์ Admin/Member และออกแบบระบบคีย์ไลเซนส์ที่ตรวจสอบฝั่งเซิร์ฟเวอร์ทุกครั้ง",howItWorks:["เลือกใช้ Supabase Auth หากต้องการระบบสมัคร/ล็อกอิน/รีเซ็ตรหัสผ่านพร้อมใช้ หรือใช้ JWT (`PyJWT` + `bcrypt`/`argon2`) หากต้องการควบคุมทั้งหมดบน VPS ของตัวเอง","กำหนด Role-Based Access Control (RBAC) เช่น `admin`, `operator`, `viewer` และตรวจสิทธิ์ผ่าน Dependency ใน Backend ทุก Endpoint ไม่พึ่งพาการซ่อนปุ่มฝั่ง Frontend อย่างเดียว","หากขายเป็นเครื่องมือหรือ SaaS ให้สร้างตาราง `licenses` เก็บ `key_hash`, `plan`, `max_devices`, `expires_at`, `status` และผูกการเช็กสิทธิ์เข้ากับ Middleware ของ API","ตั้งอายุ Access Token ให้สั้น (15–60 นาที) และใช้ Refresh Token ที่เก็บใน `HttpOnly` Cookie หรือระบบ Revoke list เมื่อต้องการเตะผู้ใช้ที่หมดอายุออกทันที"],courseAngle:"คอร์สสร้างบอทขายมักสอนแค่เช็กรหัสผ่านง่ายๆ หรือทำ License Check ฝั่ง Client ซึ่งถูกแก้บายพาสได้ในไม่กี่นาที การเช็กสิทธิ์จริงต้องอยู่ที่ Server เท่านั้น",aiCapability:"partial",aiCapabilityNote:"AI เขียนโค้ด JWT และ Supabase Auth ได้เร็ว แต่มักเผลอใช้ Secret อ่อน ลืมตรวจสิทธิ์ระดับแถว (IDOR) หรือลืมตั้งวันหมดอายุ Token จึงต้องมีคนตรวจซ้ำ",tools:[{name:"Supabase Auth",purpose:"ระบบ Authentication + Row Level Security พร้อมใช้งาน",url:"https://supabase.com/docs/guides/auth"},{name:"FastAPI Security",purpose:"ระบบ OAuth2 / Bearer Token Dependency ในตัว FastAPI",url:"https://fastapi.tiangolo.com/tutorial/security/"},{name:"OWASP API Security",purpose:"เช็กลิสต์ป้องกันช่องโหว่การยืนยันตัวตนและสิทธิ์ API",url:"https://owasp.org/www-project-api-security/"}],codeExample:{title:"FastAPI JWT Authentication + RBAC Dependency ตัวอย่างใช้งานจริง",language:"python",code:`from datetime import datetime, timedelta, timezone
import os
import jwt
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

JWT_SECRET = os.environ["JWT_SECRET"]  # ห้าม hardcode ในโค้ด
JWT_ALGO = "HS256"
security = HTTPBearer()

def create_access_token(user_id: str, role: str, minutes: int = 30) -> str:
    now = datetime.now(timezone.utc)
    payload = {
        "sub": user_id,
        "role": role,
        "iat": int(now.timestamp()),
        "exp": int((now + timedelta(minutes=minutes)).timestamp()),
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGO)

def require_role(allowed_roles: set[str]):
    def dependency(creds: HTTPAuthorizationCredentials = Depends(security)):
        try:
            payload = jwt.decode(creds.credentials, JWT_SECRET, algorithms=[JWT_ALGO])
        except jwt.PyJWTError:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Token ไม่ถูกต้องหรือหมดอายุ")
        if payload.get("role") not in allowed_roles:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="สิทธิ์ไม่เพียงพอสำหรับคำสั่งนี้")
        return payload
    return dependency`,explanation:'ใช้ `Depends(require_role({"admin", "operator"}))` แปะบน Endpoint สำคัญ เช่น สั่งรันบอทหรือดูคีย์ เพื่อบังคับตรวจ Token และ Role ฝั่งเซิร์ฟเวอร์ทุกครั้ง'},warnings:["ห้ามเก็บ Plaintext Password หรือ Plaintext License Key ในฐานข้อมูล ให้ Hash ด้วย Argon2 / Bcrypt หรือ SHA-256 (สำหรับ Random License Key ยาว)","การตรวจสอบสิทธิ์แค่ฝั่ง React/Next.js ไม่ถือเป็นความปลอดภัย ใครก็สามารถยิง cURL เข้า Backend ตรงๆ ได้หาก Backend ไม่ตรวจ Token"],references:[{title:"Supabase Auth Guides",url:"https://supabase.com/docs/guides/auth",type:"docs",lang:"EN",note:"วิธีทำ Email/OAuth Login และ Row Level Security"},{title:"FastAPI Security & OAuth2 Tutorial",url:"https://fastapi.tiangolo.com/tutorial/security/",type:"docs",lang:"EN",note:"แนวทางทำ JWT และ Dependency Injection อย่างเป็นทางการ"},{title:"OWASP API Security Project",url:"https://owasp.org/www-project-api-security/",type:"docs",lang:"EN",note:"ดูหัวข้อ API1 (BOLA) และ API2 (Broken Authentication) เป็นพิเศษ"}]},{id:"m5-l3",title:"ระบบ Job Queue, สถานะงานแบบเรียลไทม์ และ Audit Logs",summary:"แยกคิวงานบอทออกจากเว็บเซิร์ฟเวอร์ บันทึกทุกคำสั่งที่รัน ใครเป็นคนกด รันนานแค่ไหน และพังเพราะอะไร",howItWorks:["สร้างตาราง `jobs` (เก็บ `id`, `task_type`, `status` เช่น `queued/running/done/failed`, `created_by`, `started_at`, `finished_at`, `error_message`) และตาราง `audit_logs` (เก็บประวัติการสั่งงานและการเปลี่ยนค่าคอนฟิก)",'เมื่อผู้ใช้กด "เริ่มรันบอท" จากหน้า Dashboard ให้ FastAPI บันทึกแถวใหม่ลง `jobs` แล้วโยน Job ID เข้า Redis/Celery Queue จากนั้นรีบตอบกลับ HTTP `202 Accepted` ทันที',"Worker Process ที่รันแยกต่างหากจะดึง Job ID จากคิวไปทำงาน อัปเดตความคืบหน้า (`progress`, `last_log`) กลับลงฐานข้อมูล และจับ Exception เพื่ออัปเดตสถานะเป็น `failed` พร้อมบันทึก Stack Trace","หน้า Admin Dashboard ดึงข้อมูลจาก `GET /api/jobs/{job_id}` เพื่อแสดงสถานะ ปุ่มสั่งหยุด (`cancel`) และตาราง Audit Logs ย้อนหลังได้ครบ"],courseAngle:"ระบบที่ไม่มี Job Queue และ Audit Log จะใช้งานจริงได้ไม่นาน เพราะพอมีงานค้างหรือบอทหยุดทำงานกลางดึกจะไม่มีหลักฐานเลยว่าพังที่ขั้นตอนไหน",aiCapability:"full",aiCapabilityNote:"AI ออกแบบ SQL schema, Celery worker และ Job Status API ได้แม่นยำมาก เพียงระบุ State Machine ของงานให้ครบทุกสถานะ",tools:[{name:"Redis",purpose:"Message Broker และตัวเก็บสถานะคิวความเร็วสูง",url:"https://redis.io/docs/"},{name:"Celery",purpose:"Distributed Task Queue มาตรฐานสำหรับ Python Worker",url:"https://docs.celeryq.dev/"}],codeExample:{title:"FastAPI Job Trigger + Job Status Endpoint พร้อมบันทึก Audit Log",language:"python",code:`from uuid import uuid4
from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel

router = APIRouter(prefix="/api/jobs", tags=["jobs"])

# ตัวอย่างโครงสร้างเก็บสถานะ (Production ให้ใช้ PostgreSQL + Redis)
JOBS_DB: dict[str, dict] = {}
AUDIT_LOGS: list[dict] = []

class TriggerJobRequest(BaseModel):
    task_type: str
    target_account: str

@router.post("", status_code=202)
def enqueue_job(req: TriggerJobRequest, user=Depends(require_role({"admin", "operator"}))):
    job_id = str(uuid4())
    now = datetime.now(timezone.utc).isoformat()
    JOBS_DB[job_id] = {
        "id": job_id,
        "task_type": req.task_type,
        "target_account": req.target_account,
        "status": "queued",
        "created_by": user["sub"],
        "created_at": now,
    }
    AUDIT_LOGS.append({"event": "job.enqueued", "job_id": job_id, "actor": user["sub"], "at": now})
    # เรียก celery_app.send_task("worker.run_task", args=[job_id]) ที่จุดนี้
    return {"job_id": job_id, "status": "queued"}

@router.get("/{job_id}")
def get_job_status(job_id: str, user=Depends(require_role({"admin", "operator", "viewer"}))):
    job = JOBS_DB.get(job_id)
    if not job:
        raise HTTPException(status_code=404, detail="ไม่พบงานที่ระบุ")
    return job`,explanation:"ตอบกลับ `202 Accepted` ทันทีที่ส่งงานเข้าคิว ไม่ปล่อยให้หน้าเว็บค้าง และจดบันทึก `AUDIT_LOGS` ทุกครั้งที่มีคนสั่งรันงานเพื่อตรวจสอบย้อนหลังได้"},warnings:["ต้องกำหนด Task Timeout และ Max Retries บน Worker เสมอ ไม่งั้นบอทที่ค้างจะกิน RAM และ Worker Slot จนคิวอื่นหยุดนิ่ง","ห้ามบันทึก Sensitive Token หรือรหัสผ่านลงในตาราง Audit Logs"],references:[{title:"Celery Official Documentation",url:"https://docs.celeryq.dev/",type:"docs",lang:"EN",note:"แนวทางการจัดการคิวงาน, Retry และ Worker Concurrency"},{title:"Redis Documentation",url:"https://redis.io/docs/",type:"docs",lang:"EN",note:"คู่มือการใช้งาน Redis เป็น Broker และ Cache"},{title:"FastAPI Background Tasks vs Task Queue",url:"https://fastapi.tiangolo.com/tutorial/background-tasks/",type:"docs",lang:"EN",note:"เข้าใจว่างานแบบไหนใช้ BackgroundTasks และงานแบบไหนต้องแยก Celery/Redis"}]}]},{id:"module-6",number:6,slug:"vps-docker-deploy",title:"นำระบบขึ้น Linux VPS รัน 24 ชม.",shortTitle:"VPS & Docker",subtitle:"เช่า Ubuntu VPS ราคาประหยัด แพ็กด้วย Docker Compose และทำ HTTPS อัตโนมัติด้วย Caddy",phase:"deploy",difficulty:"กลาง",estimatedHours:"3–5 ชม.",iconName:"Server",overview:"ย้ายระบบทั้งหมดจากเครื่องส่วนตัวขึ้น Linux VPS เพื่อรันต่อเนื่อง 24 ชั่วโมงโดยไม่ต้องเปิดคอมทิ้งไว้ พร้อมระบบ Restart อัตโนมัติเมื่อโปรแกรมแครชหรือเครื่องรีบูต และโดเมน HTTPS ฟรี",coursePromise:"อัปโหลดโปรเจกต์ขึ้น Cloud VPS ครั้งเดียว บอทและเว็บหลังบ้านรันเอง 24 ชม. แบบมืออาชีพ",realityCheck:"AI เขียน Dockerfile, docker-compose.yml และ Caddyfile ได้แม่นมาก แต่ขั้นตอนการเช่า VPS, ผูกบัตร, ชี้ DNS A Record และการล็อกอิน SSH ครั้งแรก มนุษย์ต้องเป็นคนทำเองทั้งหมด",lessons:[{id:"m6-l1",title:"เลือกและเตรียม Linux VPS ราคาประหยัด (Hetzner / DigitalOcean / Vultr)",summary:"เลือกสเปก Ubuntu VPS ให้คุ้มงบ (เริ่มต้น ~150–300 บาท/เดือน) พร้อมตั้งค่าพื้นฐานก่อนลงแอป",howItWorks:["เลือกผู้ให้บริการ VPS ที่เสถียรและคิดราคาชัดเจน เช่น Hetzner Cloud (คุ้มค่าสุด), DigitalOcean หรือ Vultr โดยเลือก OS เป็น Ubuntu 24.04 LTS","คำนวณสเปกให้เหมาะกับงาน: API + Telegram Bot + Worker ทั่วไปใช้ 2 vCPU / 2–4 GB RAM ก็เหลือเฟือ แต่หากรัน Headless Browser (Playwright) ควรเริ่มที่ 4 GB RAM ขึ้นไป","สร้าง Swap File ขนาด 2 GB บน Ubuntu เพื่อกัน Out-of-Memory (OOM Killer) เวลามีงานพุ่งชั่วคราว","ชี้ DNS A Record ของโดเมน (เช่น `app.yourdomain.com`) มายัง Public IPv4 ของ VPS เพื่อให้พร้อมรับ HTTPS ในขั้นตอนถัดไป"],courseAngle:"หลายคนโดนขายคอร์สแล้วคิดว่าต้องเช่าเซิร์ฟเวอร์แพงเดือนละหลายพัน ทั้งที่ระบบ Automation + Admin ส่วนใหญ่รันบน VPS เดือนละไม่กี่ร้อยบาทได้สบาย",aiCapability:"human-only",aiCapabilityNote:"การสมัครบัญชี Cloud, ยืนยันตัวตน, ผูกบัตรชำระเงิน และตั้งค่า DNS บน Domain Registrar ต้องให้มนุษย์ทำเอง AI ช่วยแนะนำสเปกและชุดคำสั่งเตรียมเครื่องได้",tools:[{name:"Hetzner Cloud",purpose:"Linux VPS สเปกแรงราคาประหยัด (มีโซน Singapore / EU)",url:"https://www.hetzner.com/cloud"},{name:"DigitalOcean",purpose:"Cloud VPS ที่ใช้ง่ายและมีเอกสารสอนเยอะที่สุดเจ้าหนึ่ง",url:"https://www.digitalocean.com"},{name:"Vultr",purpose:"VPS ที่มี Data Center ใกล้ไทย (Singapore / Tokyo)",url:"https://www.vultr.com"}],codeExample:{title:"คำสั่งเตรียม Ubuntu 24.04 LTS + สร้าง Swap 2GB + ติดตั้ง Docker",language:"bash",code:`# 1. อัปเดตแพ็กเกจและตั้งเวลาเป็นเอเชีย/กรุงเทพฯ
sudo apt update && sudo apt upgrade -y
sudo timedatectl set-timezone Asia/Bangkok

# 2. สร้าง Swap 2GB กัน RAM เต็มฉุกเฉิน
sudo fallocate -l 2G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab

# 3. ติดตั้ง Docker Engine + Compose Plugin
curl -fsSL https://get.docker.com | sudo sh
sudo usermod -aG docker $USER
docker compose version`,explanation:"ตั้ง Timezone เป็น `Asia/Bangkok` เพื่อให้ Cron และ Log ตรงกับเวลาไทย สร้าง Swap กันแอปโดนระบบฆ่าเมื่อ RAM พุ่ง และลง Docker แบบ Official"},warnings:["ห้ามเลือก VPS สเปก RAM 512 MB มารัน Node.js Build + Python + Browser พร้อมกัน เพราะเครื่องจะค้างจน SSH ไม่เข้า","เช็กโซน Data Center (เช่น Singapore) หากระบบต้องคุยกับ API ในเอเชียเพื่อลด Latency"],references:[{title:"Ubuntu Server Official Documentation",url:"https://documentation.ubuntu.com/server/",type:"docs",lang:"EN",note:"คู่มือดูแลระบบ Ubuntu Server อย่างเป็นทางการ"},{title:"Hetzner Cloud Platform",url:"https://www.hetzner.com/cloud",type:"tool",lang:"EN",note:"ผู้ให้บริการ VPS ที่ได้รับความนิยมสูงในสาย Self-Hosted"},{title:"NetworkChuck — Linux & Cloud Server Fundamentals",url:"https://www.youtube.com/@NetworkChuck",type:"youtube",lang:"EN",note:"อธิบายการเช่าและตั้งค่า Linux Server ให้เข้าใจง่ายสำหรับมือใหม่"}]},{id:"m6-l2",title:"แพ็กแอปด้วย Docker & Docker Compose (`restart: always`)",summary:"รวม API, Worker, Redis และฐานข้อมูลไว้ในไฟล์เดียว สั่งเปิด-ปิด-อัปเดตได้ด้วยคำสั่งเดียว และฟื้นตัวอัตโนมัติเมื่อแครช",howItWorks:["เขียน `Dockerfile` แบบ Multi-stage หรือ Slim image (`python:3.12-slim`) เพื่อลดขนาด Image และรันด้วย Non-root user เพื่อความปลอดภัย","สร้าง `docker-compose.yml` ที่ผูก Service ทั้งหมดเข้าด้วยกัน (`api`, `worker`, `redis`, `caddy`) บน Docker Network ภายในเดียวกัน","ตั้งค่า `restart: unless-stopped` (หรือ `restart: always`) ให้ทุก Container เพื่อให้ระบบสตาร์ทกลับมาเองอัตโนมัติหากแอปแครชหรือ VPS รีบูต","กำหนด Named Volumes สำหรับเก็บข้อมูลที่ห้ามหาย (เช่น ฐานข้อมูล, ไฟล์อัปโหลด, SSL certificates) และอ่านค่าความลับจากไฟล์ `.env` ภายนอก Image"],courseAngle:"ถ้าไม่ใช้ Docker แล้วลง Python/Node ปนกันตรงๆ บน VPS เวลามีอัปเดต Dependency หรือย้ายเครื่องจะพังง่ายมาก Docker ทำให้ย้ายเครื่องได้ใน 5 นาที",aiCapability:"full",aiCapabilityNote:"AI เขียน Dockerfile และ docker-compose.yml ได้ยอดเยี่ยม รวมถึงช่วย Optimize ขนาด Image และแก้ Error ตอน Build ได้รวดเร็ว",tools:[{name:"Docker Compose",purpose:"จัดการหลาย Container พร้อมกันด้วยไฟล์ YAML เดียว",url:"https://docs.docker.com/compose/"}],codeExample:{title:"Copy-ready Dockerfile + docker-compose.yml สำหรับ API + Worker + Redis",language:"yaml",code:`# --- Dockerfile ---
# FROM python:3.12-slim
# WORKDIR /app
# COPY requirements.txt .
# RUN pip install --no-cache-dir -r requirements.txt
# COPY . .
# RUN useradd -m appuser && chown -R appuser:appuser /app
# USER appuser
# CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]

# --- docker-compose.yml ---
services:
  api:
    build: .
    env_file: .env
    restart: unless-stopped
    mem_limit: 512m
    logging:
      driver: json-file
      options:
        max-size: "10m"
        max-file: "3"
    depends_on:
      - redis
    networks:
      - internal

  worker:
    build: .
    command: celery -A app.worker worker --loglevel=info --concurrency=2
    env_file: .env
    restart: unless-stopped
    mem_limit: 512m
    logging:
      driver: json-file
      options:
        max-size: "10m"
        max-file: "3"
    depends_on:
      - redis
    networks:
      - internal

  redis:
    image: redis:7-alpine
    command: ["redis-server", "--requirepass", "\${REDIS_PASSWORD}", "--appendonly", "yes"]
    restart: unless-stopped
    mem_limit: 256m
    volumes:
      - redis_data:/data
    networks:
      - internal

  caddy:
    image: caddy:2-alpine
    restart: unless-stopped
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./Caddyfile:/etc/caddy/Caddyfile:ro
      - caddy_data:/data
      - caddy_config:/config
    networks:
      - internal

volumes:
  redis_data:
  caddy_data:
  caddy_config:

networks:
  internal:`,explanation:"สังเกตว่า `api` และ `redis` ไม่ได้เปิด `ports:` ออกสู่ภายนอก มีเพียง `caddy` เท่านั้นที่รับพอร์ต 80/443 แล้วส่งต่อภายในเครือข่าย `internal` ทำให้ปลอดภัยกว่ามาก"},warnings:["ห้าม Copy ไฟล์ `.env` หรือไฟล์ `.har` เข้าไปใน Docker Image โดยเด็ดขาด ให้ใส่ไว้ใน `.dockerignore` และส่งผ่าน `env_file:` ตอนรันแทน",'ระวัง Docker เจาะ UFW: Docker แก้ iptables เอง ถ้าใส่ `ports: "8000:8000"` พอร์ตจะเปิดสู่โลกทั้งที่ UFW ปิดอยู่ ให้ใช้ `127.0.0.1:8000:8000` หรือซ่อนไว้ใน internal network หลัง Caddy และต้องตั้ง `logging: max-size: 10m` + `mem_limit` กันดิสก์เต็มและ OOM ล้มทั้งเครื่อง',"ฐานข้อมูล: หากใช้ SQLite กับ Worker เดียวให้เปิด `PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000;` แต่ถ้ามี FastAPI + Celery รันพร้อมกันให้ย้ายไป PostgreSQL ทันที"],references:[{title:"Docker Compose Official Documentation",url:"https://docs.docker.com/compose/",type:"docs",lang:"EN",note:"คู่มือ Compose file, Networking, Volumes และ Restart policies"},{title:"TechWorld with Nana — Docker & DevOps Tutorials",url:"https://www.youtube.com/@TechWorldwithNana",type:"youtube",lang:"EN",note:"อธิบาย Docker, Docker Compose และสถาปัตยกรรม Container ได้ชัดที่สุดช่องหนึ่ง"},{title:"KongRuksiam Official — Docker พื้นฐานภาษาไทย",url:"https://www.youtube.com/@KongRuksiamOfficial",type:"youtube",lang:"TH",note:"ปูพื้นฐาน Docker และ Container สำหรับผู้เริ่มต้นภาษาไทย"}]},{id:"m6-l3",title:"Caddy Automatic HTTPS Reverse Proxy และทางเลือก `systemd`",summary:"ออกใบรับรอง SSL อัตโนมัติฟรีด้วย Caddy ในไม่กี่บรรทัด พร้อมรู้จัก `systemd` สำหรับโปรเจกต์เบาๆ ที่ไม่อยากใช้ Docker",howItWorks:["สร้างไฟล์ `Caddyfile` ระบุชื่อโดเมนของคุณและชี้ `reverse_proxy api:8000` — Caddy จะติดต่อ Let’s Encrypt ออกและต่ออายุใบรับรอง HTTPS ให้อัตโนมัติโดยไม่ต้องตั้ง Cron เอง","ใช้ Caddy บังคับเปลี่ยน HTTP เป็น HTTPS อัตโนมัติ และเพิ่ม Security Headers พื้นฐาน เช่น `Strict-Transport-Security` และ `X-Frame-Options`","สำหรับสคริปต์เดี่ยวขนาดเล็ก (เช่น Telegram Bot ตัวเดียว) ที่ไม่อยากลง Docker สามารถใช้ `systemd` Unit File บน Ubuntu เพื่อสั่งให้รันเป็น Background Service พร้อม `Restart=always` ได้เช่นกัน","ตรวจสอบ Log การทำงานด้วย `docker compose logs -f caddy` หรือ `journalctl -u mybot.service -f`","ทางเลือกยุคใหม่จากสาย VPS & Self-Hosting 100 ช่อง: ใช้ **Coolify** หรือ **Dokploy** แปลง VPS เป็น PaaS ส่วนตัว (มี Web UI, Git Auto-Deploy, Preview URL และ **Traefik** จัดการ HTTPS อัตโนมัติ) หรือใช้ **Cloudflare Tunnel** ร่วมกับ Caddy เพื่อซ่อน Origin IP ไม่ต้องเปิดพอร์ต 80/443 สู่สาธารณะเลย"],courseAngle:"หลายคอร์สยังสอนตั้งค่า Nginx + Certbot ที่ต้องแก้ไฟล์ยาวและลืมต่ออายุ SSL กันบ่อย การใช้ Caddy ลดความผิดพลาดลงได้มากและเหมาะกับงานสาย AI/Automation",aiCapability:"full",aiCapabilityNote:"AI สร้าง Caddyfile และ systemd service unit ได้ถูกต้อง 100% หากเราระบุชื่อโดเมน พอร์ตภายใน และ Path ของ Virtualenv ให้ครบ",tools:[{name:"Caddy Server",purpose:"Web Server & Reverse Proxy พร้อม Automatic HTTPS ในตัว",url:"https://caddyserver.com/docs/"},{name:"Coolify / Dokploy",purpose:"Self-Hosted PaaS บน VPS สำหรับ Deploy Docker/Git/SSL ผ่านหน้าเว็บ",url:"https://coolify.io/docs"},{name:"Cloudflare Tunnel (cloudflared)",purpose:"เผยแพร่เว็บจาก VPS โดยไม่ต้องเปิดพอร์ต 80/443 บน Public IP",url:"https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/"},{name:"Ubuntu systemd",purpose:"ระบบจัดการ Service พื้นฐานของ Linux สำหรับรันบอท 24 ชม.",url:"https://documentation.ubuntu.com/server/"}],codeExample:{title:"Caddyfile (Auto HTTPS) + ตัวอย่าง systemd Service ทางเลือก",language:"caddyfile",code:`# --- Caddyfile ---
app.yourdomain.com {
    encode zstd gzip

    header {
        X-Content-Type-Options nosniff
        X-Frame-Options DENY
        Referrer-Policy strict-origin-when-cross-origin
    }

    reverse_proxy api:8000
}

# --- ทางเลือกกรณีไม่ใช้ Docker: /etc/systemd/system/mybot.service ---
# [Unit]
# Description=Automation Bot Service
# After=network-online.target
#
# [Service]
# User=deploy
# WorkingDirectory=/home/deploy/mybot
# EnvironmentFile=/home/deploy/mybot/.env
# ExecStart=/home/deploy/mybot/.venv/bin/python -m bot.main
# Restart=always
# RestartSec=5
#
# [Install]
# WantedBy=multi-user.target`,explanation:"Caddyfile เพียง 10 บรรทัดก็เปิด HTTPS + บีบอัด gzip/zstd + Security Headers ได้ครบ ส่วน systemd unit ด้านล่างใช้แทน Docker ได้ทันทีสำหรับบอทเดี่ยว"},warnings:["ตรวจสอบว่า DNS A Record ชี้มาที่ IP ของ VPS เรียบร้อยก่อนรัน Caddy ไม่งั้น Let’s Encrypt จะยืนยันโดเมนไม่ผ่านและติด Rate Limit ชั่วคราว","อย่ารัน `systemd` service ด้วย `User=root` ให้สร้าง User ธรรมดาแยกเฉพาะสำหรับรันแอปเสมอ"],references:[{title:"Caddy Official Documentation — Reverse Proxy & Automatic HTTPS",url:"https://caddyserver.com/docs/",type:"docs",lang:"EN",note:"คู่มือ Caddyfile และการทำ Reverse Proxy"},{title:"Ubuntu Server Documentation",url:"https://documentation.ubuntu.com/server/",type:"docs",lang:"EN",note:"การจัดการบริการบน Ubuntu และ systemd"},{title:"Docker Compose Networking Docs",url:"https://docs.docker.com/compose/how-tos/networking/",type:"docs",lang:"EN",note:"วิธีที่ Caddy คุยกับ Container อื่นผ่านชื่อ Service"}]}]},{id:"module-7",number:7,slug:"security-operations",title:"ความปลอดภัยและการดูแลระบบ",shortTitle:"Security & Ops",subtitle:"ล็อก VPS ด้วย SSH Key + UFW + Fail2ban, ซ่อน Secret, กันยิงรัว และเฝ้าระวังระบบ 24 ชม.",phase:"deploy",difficulty:"กลาง",estimatedHours:"3–4 ชม.",iconName:"ShieldCheck",overview:"VPS ที่เพิ่งเปิดใหม่จะถูกบอทสแกนยิงรหัสผ่านภายในไม่กี่นาที โมดูลนี้สรุปขั้นตอน Hardening มาตรฐานอุตสาหกรรมที่ต้องทำตั้งแต่วันแรก พร้อมระบบเตือนภัยก่อนระบบล่มจริง",coursePromise:"ป้องกันระบบหลังบ้านและ VPS ไม่ให้โดนแฮ็ก พร้อมดูแลให้ทำงานเสถียรยาวๆ ไม่ล่มกลางทาง",realityCheck:"คอร์สสายทำเงินมักข้ามเรื่อง Security เพื่อรีบโชว์ผลลัพธ์ แต่ในโลกจริงถ้าเปิดพอร์ต Redis/DB ทิ้งไว้ หรือปล่อย Root Password อ่อน VPS จะโดนยึดไปขุดเหรียญหรือขโมย API Key ภายในไม่กี่วัน",lessons:[{id:"m7-l1",title:"Ubuntu VPS Hardening: SSH Key, ปิด Root Password, UFW และ Fail2ban",summary:"ปิดช่องทางโจมตีหลักของ Linux Server ตั้งแต่ 10 นาทีแรกหลังเช่าเครื่อง",howItWorks:["สร้าง SSH Key คู่ใหม่บนเครื่องเรา (`ssh-keygen -t ed25519`) แล้วส่ง Public Key ไปไว้ใน User ใหม่ที่มีสิทธิ์ `sudo` จากนั้นทดสอบล็อกอินด้วย Key ให้ผ่านก่อน","แก้ `/etc/ssh/sshd_config` เพื่อปิด `PermitRootLogin no` และ `PasswordAuthentication no` เพื่อตัดโอกาสการเดารหัสผ่าน SSH 100%","เปิดใช้ UFW Firewall โดยตั้งค่าเริ่มต้น `default deny incoming` แล้วเปิดเฉพาะพอร์ตที่จำเป็นจริง (`22/tcp`, `80/tcp`, `443/tcp`) — หรือปิดพอร์ต 22 สาธารณะแล้วเข้าผ่าน Tailscale อย่างเดียว","ติดตั้งและเปิดใช้ Fail2ban (`banaction = ufw`) เพื่อตรวจ Log การล็อกอินผิดซ้ำๆ และแบน IP ผู้บุกรุกอัตโนมัติ","อัปเกรดชั้นป้องกันเชิงรุกด้วย **CrowdSec** (แชร์ฐานข้อมูล IP ผู้โจมตีจาก Community ทั่วโลกมาช่วยกันบล็อกตั้งแต่ก่อนเจาะ) และเฝ้าระวัง Log/ไฟล์ผิดปกติด้วย **Wazuh** SIEM เมื่อต้องดูแล VPS หลายเครื่อง"],courseAngle:"ขั้นตอนพวกนี้ใช้เวลาทำไม่ถึง 15 นาที แต่ช่วยกันภัยคุกคามอัตโนมัติบนอินเทอร์เน็ตได้มากกว่า 95%",aiCapability:"partial",aiCapabilityNote:"AI เขียนสคริปต์ Hardening และไฟล์ Config ได้แม่น แต่คุณต้องเป็นคนทดสอบ SSH Session ใหม่ก่อนปิดหน้าต่างเดิม เพื่อป้องกันล็อกตัวเองออกจากเซิร์ฟเวอร์",tools:[{name:"UFW (Ubuntu Firewall)",purpose:"ไฟร์วอลล์ควบคุมพอร์ตเข้า-ออกบน Ubuntu",url:"https://help.ubuntu.com/community/UFW"},{name:"Fail2ban",purpose:"ตรวจจับและแบน IP ที่พยายาม Brute-force อัตโนมัติ",url:"https://github.com/fail2ban/fail2ban"},{name:"CrowdSec Security Engine",purpose:"Firewall เชิงรุกรวมพลัง Community (Collaborative IPS) สำหรับ Linux & Docker",url:"https://docs.crowdsec.net/"}],codeExample:{title:"ชุดคำสั่ง Ubuntu VPS Hardening (SSH Key + UFW + Fail2ban)",language:"bash",code:`# 1. สร้าง user ใหม่แทน root (รันขณะเป็น root)
adduser deploy
usermod -aG sudo deploy
rsync --archive --chown=deploy:deploy ~/.ssh /home/deploy

# 2. ปิด Root Login และ Password Auth (ทดสอบล็อกอิน deploy ด้วย SSH Key ก่อน!)
sudo tee /etc/ssh/sshd_config.d/99-hardening.conf > /dev/null <<'EOF'
PermitRootLogin no
PasswordAuthentication no
PubkeyAuthentication yes
MaxAuthTries 3
EOF
sudo sshd -t && sudo systemctl reload ssh

# 3. ตั้งค่า UFW Firewall (ต้อง allow ssh ก่อน enable เสมอ!)
sudo apt install -y ufw fail2ban
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow OpenSSH
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw --force enable
sudo ufw status verbose

# 4. ตั้งค่า Fail2ban ผูกกับ UFW
sudo tee /etc/fail2ban/jail.local > /dev/null <<'EOF'
[DEFAULT]
banaction = ufw
bantime = 1h
findtime = 10m
maxretry = 5

[sshd]
enabled = true
EOF
sudo systemctl enable --now fail2ban
sudo fail2ban-client status sshd`,explanation:"รัน `sudo sshd -t` เพื่อตรวจไวยากรณ์ก่อน Reload เสมอ และเปิด Terminal หน้าต่างที่สองทดสอบ `ssh deploy@<IP>` ให้เข้าได้จริงก่อนปิดหน้าต่างเดิม"},warnings:["ห้ามเปิด `ufw enable` โดยยังไม่สั่ง `ufw allow OpenSSH` (หรือพอร์ต SSH ที่คุณใช้) เพราะจะตัดการเชื่อมต่อตัวเองทันที",'ระวังเรื่อง Docker กับ UFW: หากใส่ `ports: ["6379:6379"]` ใน Docker Compose พอร์ตนั้นอาจทะลุ UFW ได้ ให้ผูกเป็น `127.0.0.1:6379:6379` หรือไม่เปิดพอร์ตออกนอก Docker Network เลย'],references:[{title:"Ubuntu Community Wiki — UFW Firewall",url:"https://help.ubuntu.com/community/UFW",type:"docs",lang:"EN",note:"คู่มือคำสั่งและการตั้งกฎ UFW บน Ubuntu"},{title:"Fail2ban Official GitHub Repository",url:"https://github.com/fail2ban/fail2ban",type:"github",lang:"EN",note:"ซอร์สโค้ดและเอกสารการตั้งค่า Jail/Filter ของ Fail2ban"},{title:"NetworkChuck — Securing Your Linux Server",url:"https://www.youtube.com/@NetworkChuck",type:"youtube",lang:"EN",note:"วิดีโอสอนทำ SSH Key, Firewall และ Fail2ban ทีละขั้น"}]},{id:"m7-l2",title:"Secret Hygiene (`.env`), Zero Hardcoded Keys และ Rate Limiting",summary:"จัดการ API Key / Token ไม่ให้รั่วไหลขึ้น Git และป้องกันการยิง API รัวจนเซิร์ฟเวอร์ล่มหรือบิลพุ่ง",howItWorks:["แยกค่าความลับทั้งหมด (`JWT_SECRET`, `TELEGRAM_BOT_TOKEN`, `DB_URL`, API Keys) ไว้ในไฟล์ `.env` พร้อมกำหนดสิทธิ์ `chmod 600 .env` และใส่ `.env` ใน `.gitignore` ตั้งแต่นาทีแรก","เก็บเฉพาะไฟล์ `.env.example` (มีแต่ชื่อตัวแปร ไม่มีค่าจริง) ไว้ใน Git Repository เพื่อให้ทีมหรือ AI รู้ว่าต้องใช้ตัวแปรอะไรบ้าง","ติด Rate Limiting บน Endpoint ที่เสี่ยงถูกยิงรัว เช่น `/api/login` และ `/api/jobs` ด้วย SlowAPI (ฝั่ง FastAPI + Redis) เพื่อจำกัดจำนวนครั้งต่อ IP/User","หากเคยเผลอ Commit Key ขึ้น Git ไปแล้ว ให้ถือว่า Key นั้นรั่วทันที ต้อง Rotate (ยกเลิกแล้วออก Key ใหม่) ไม่ใช่แค่ลบ Commit ทิ้ง"],courseAngle:"เวลาสั่ง AI เขียนโค้ดเร็วๆ หลายคนเผลอแปะ Token ลงในโค้ดหรือ Prompt แล้วอัปขึ้น GitHub แบบ Public จนโดนดูด API Key ไปใช้ภายในไม่กี่นาที",aiCapability:"full",aiCapabilityNote:"AI ช่วยใส่ SlowAPI, ตรวจสอบโค้ดหา Hardcoded Secret และสร้าง `.env.example` ให้ครบได้ แต่คุณต้องไม่แปะ Secret จริงลงในแชตหรือ Git เอง",tools:[{name:"SlowAPI",purpose:"Rate Limiter สำหรับ FastAPI / Starlette รองรับ Redis",url:"https://slowapi.readthedocs.io/"},{name:"OWASP API Security Top 10",purpose:"มาตรฐานป้องกัน API4 (Unrestricted Resource Consumption)",url:"https://owasp.org/www-project-api-security/"}],codeExample:{title:"Rate Limiting บน FastAPI ด้วย SlowAPI + บังคับอ่านค่าจาก Environment",language:"python",code:`import os
from fastapi import FastAPI, Request
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded

limiter = Limiter(
    key_func=get_remote_address,
    storage_uri=os.getenv("REDIS_URL", "redis://redis:6379/0"),
)

app = FastAPI()
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

@app.post("/api/login")
@limiter.limit("5/minute")
async def login(request: Request):
    # จำกัด IP ละไม่เกิน 5 ครั้ง/นาที กันการเดารหัสผ่าน
    return {"message": "ok"}`,explanation:"เก็บตัวนับ Rate Limit ไว้ใน Redis เพื่อให้ทำงานแม่นยำแม้จะรัน API หลาย Worker พร้อมกัน และช่วยกันทั้ง Brute-force และสคริปต์ยิงรัว"},warnings:["ห้ามนำไฟล์ `.env` ขึ้น Git แม้จะเป็น Private Repo ก็ตาม เพราะเมื่อแชร์โค้ดหรือย้ายเครื่องมีโอกาสหลุดสูง","เมื่อใช้ Reverse Proxy (Caddy) ด้านหน้า ให้ตั้งค่า Trusted Proxy Headers เพื่อให้ Rate Limiter อ่าน IP จริงของลูกค้า ไม่ใช่ IP ของ Container Caddy"],references:[{title:"SlowAPI Official Documentation",url:"https://slowapi.readthedocs.io/",type:"docs",lang:"EN",note:"วิธีตั้ง Rate Limit ราย IP / ราย User บน FastAPI"},{title:"OWASP API Security Top 10",url:"https://owasp.org/www-project-api-security/",type:"docs",lang:"EN",note:"หลักการจำกัดโควต้าและการป้องกันการใช้ทรัพยากรเกินพิกัด"},{title:"FastAPI Settings & Environment Variables",url:"https://fastapi.tiangolo.com/advanced/settings/",type:"docs",lang:"EN",note:"การใช้ Pydantic BaseSettings โหลดและตรวจสอบไฟล์ `.env`"}]},{id:"m7-l3",title:"Healthcheck, Uptime Monitoring และการ Backup/Rollback",summary:"รู้ก่อนลูกค้าเมื่อระบบมีปัญหา ตรวจสุขภาพ DB/Redis อัตโนมัติ และมีแผนกู้คืนเมื่ออัปเดตพลาด",howItWorks:["สร้าง Endpoint `/api/health` ที่ทดสอบการเชื่อมต่อจริง (เช่น Ping Redis และ Query ฐานข้อมูลแบบเร็ว) หากองค์ประกอบใดล่มให้คืน HTTP `503 Service Unavailable`","ใส่ `healthcheck:` ใน `docker-compose.yml` เพื่อตรวจ Container เป็นระยะ และรัน Uptime Kuma (Self-hosted ฟรี) เพื่อส่งแจ้งเตือนเข้า Telegram ทันทีที่เว็บหรือ API ตอบช้า/ล่ม","ตั้ง Cron สำรองฐานข้อมูล (`pg_dump` หรือ `sqlite3 .backup`) ทุกคืนพร้อมบีบอัดและเก็บสำเนาไว้นอกเครื่อง VPS (เช่น Object Storage หรืออีกเครื่อง)","ใช้ Git Tag หรือ Docker Image Tag ทุกครั้งที่ Deploy เพื่อให้สามารถ Rollback กลับเวอร์ชันก่อนหน้าได้ภายใน 1 นาทีหากโค้ดใหม่มีบั๊ก"],courseAngle:"ระบบที่รัน 24 ชม. ไม่ได้วัดกันที่วันเปิดตัว แต่วัดกันที่เวลาตี 3 ถ้าระบบล่ม คุณรู้ตัวภายใน 1 นาทีและกู้กลับมาได้ใน 3 นาทีหรือไม่",aiCapability:"full",aiCapabilityNote:"AI เขียน Healthcheck endpoint, Docker healthcheck, และสคริปต์ Backup cron ได้ครบถ้วน ส่วนการตั้งค่าแจ้งเตือนและทดสอบ Restore จริงคุณต้องลองกดเอง",tools:[{name:"Uptime Kuma",purpose:"ระบบ Monitor เว็บ/API แบบ Self-hosted ฟรี พร้อมแจ้งเตือน Telegram",url:"https://github.com/louislam/uptime-kuma/wiki"},{name:"Docker Compose Healthcheck",purpose:"ตรวจสถานะ Container อัตโนมัติใน Compose",url:"https://docs.docker.com/compose/"}],codeExample:{title:"Deep Healthcheck ใน FastAPI + Docker Healthcheck Config",language:"python",code:`from fastapi import FastAPI, HTTPException
import redis.asyncio as redis
import os

app = FastAPI()
redis_client = redis.from_url(os.getenv("REDIS_URL", "redis://redis:6379/0"))

@app.get("/api/health")
async def deep_health():
    try:
        pong = await redis_client.ping()
        if not pong:
            raise RuntimeError("Redis ping failed")
    except Exception as exc:
        raise HTTPException(status_code=503, detail=f"Dependency unhealthy: {exc}")
    return {"status": "healthy", "redis": "up"}

# เพิ่มใน docker-compose.yml ใต้ service api:
# healthcheck:
#   test: ["CMD", "python", "-c", "import urllib.request; urllib.request.urlopen('http://127.0.0.1:8000/api/health', timeout=3)"]
#   interval: 30s
#   timeout: 5s
#   retries: 3`,explanation:"Deep Healthcheck จะเช็กถึง Redis/DB จริง ไม่ใช่แค่ตอบ 200 เสมอ เมื่อ Uptime Kuma ยิงมาเช็กทุก 60 วินาทีและได้ 503 จะเด้งแจ้งเตือนเข้ามือถือทันที"},warnings:["ห้ามเปิดเผย Stack Trace หรือรหัสผ่านฐานข้อมูลในข้อความตอบกลับของ `/api/health` เพราะเป็น Endpoint ที่ไม่ได้ล็อกอิน","Backup ที่ไม่เคยลอง Restore ถือว่ายังไม่มี Backup — ควรซ้อมกู้ข้อมูลอย่างน้อยเดือนละครั้ง และใช้ Dead-Man’s Switch ภายนอก (เช่น healthchecks.io) เพราะ Alert ที่รันบน VPS เครื่องเดียวกันจะเงียบไปพร้อมกับเครื่องตอนล่ม"],references:[{title:"Uptime Kuma Official Wiki",url:"https://github.com/louislam/uptime-kuma/wiki",type:"github",lang:"EN",note:"วิธีติดตั้ง Uptime Kuma บน Docker และเชื่อมแจ้งเตือน Telegram"},{title:"Docker Compose Healthcheck Specification",url:"https://docs.docker.com/compose/compose-file/05-services/#healthcheck",type:"docs",lang:"EN",note:"รายละเอียดการตั้ง interval, timeout และ retries"},{title:"FastAPI Async & Lifespan Events",url:"https://fastapi.tiangolo.com/advanced/events/",type:"docs",lang:"EN",note:"การเปิด-ปิด Connection Pool อย่างสะอาดเมื่อเริ่มและหยุดเซิร์ฟเวอร์"}]}]},{id:"module-8",number:8,slug:"mobile-remote-control",title:"ควบคุมระบบผ่านมือถือและแท็บเล็ตจากทุกที่",shortTitle:"Mobile Control",subtitle:"สั่งงานผ่าน PWA + Tailscale VPN, บอท Telegram ส่วนตัว และระบบแจ้งเตือน Error อัตโนมัติ",phase:"deploy",difficulty:"เริ่มต้น",estimatedHours:"2–4 ชม.",iconName:"Radio",overview:"ปิดจบลูปด้วยความสะดวกและความปลอดภัยสูงสุด: สั่งเริ่ม/หยุดบอท ดู Log และรับแจ้งเตือนปัญหาได้จาก iPhone, iPad หรือ Android โดยไม่ต้องพกโน้ตบุ๊กและไม่ต้องเปิดพอร์ต Admin สู่เน็ตสาธารณะ",coursePromise:"คุมบอทและดูยอด/สถานะทุกอย่างจากมือถือได้ทุกที่ทุกเวลาเหมือนมีแอปส่วนตัว",realityCheck:"ไม่ต้องเสียเวลาเขียนแอป iOS/Android Native และไม่ต้องส่งขึ้น App Store ให้ยุ่งยาก — แค่ใช้ PWA หลัง Tailscale VPN คู่กับ Telegram Bot Controller ก็คุมได้ครบ ปลอดภัยกว่า และทำเสร็จในวันเดียว",lessons:[{id:"m8-l1",title:"ทางเลือกที่ 1: Mobile-Responsive PWA Admin ผ่าน Tailscale Mesh VPN",summary:"เปลี่ยนหน้าเว็บ Admin เป็นแอปบนหน้าจอมือถือ (Add to Home Screen) และเข้าถึงผ่านเครือข่ายส่วนตัว Zero Public Ports",howItWorks:["ติดตั้ง Tailscale ทั้งบน Linux VPS และบนมือถือ/แท็บเล็ตของคุณด้วยบัญชีเดียวกัน — ทุกเครื่องจะได้ IP ส่วนตัว (`100.x.y.z`) ที่เข้ารหัส WireGuard แบบ End-to-End","ปิดไม่ให้หน้า Admin Dashboard เปิดพอร์ตออกอินเทอร์เน็ตสาธารณะ แต่ให้ฟังเฉพาะบน Tailscale Interface หรือใช้ `tailscale serve` เพื่อสร้าง HTTPS ภายในวง VPN เท่านั้น","เพิ่มไฟล์ `manifest.webmanifest` และ Viewport Meta Tag ให้หน้าเว็บ Admin แสดงผลพอดีจอมือถือ (390px) พร้อมปุ่มกดขนาดใหญ่ (อย่างน้อย 44×44 px)",'กด "Add to Home Screen" บน Safari (iOS/iPadOS) หรือ Chrome (Android) เพื่อเปิดหน้า Admin แบบเต็มจอเหมือนแอป Native ได้ทันทีจากทุกที่ทั่วโลก'],courseAngle:"วิธีนี้ปลอดภัยกว่าการเปิดหน้า Admin ทิ้งไว้บนโดเมนสาธารณะหลายเท่า เพราะคนนอกมองไม่เห็นแม้แต่หน้าล็อกอินของคุณเลย",aiCapability:"partial",aiCapabilityNote:"AI สร้างหน้า Mobile UI และ `manifest.webmanifest` ให้ได้ทันที แต่การลงแอป Tailscale บนมือถือและกด Authenticate เข้า Tailnet เป็นขั้นตอนที่มนุษย์ต้องทำเอง",tools:[{name:"Tailscale",purpose:"Private Mesh VPN (WireGuard) ฟรีสำหรับใช้ส่วนตัวสูงสุด 100 อุปกรณ์",url:"https://tailscale.com/docs"},{name:"MDN Progressive Web Apps",purpose:"มาตรฐานการทำ Web App Manifest ให้ติดตั้งลงหน้าจอมือถือได้",url:"https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps"}],codeExample:{title:"ตั้งค่า Tailscale บน VPS + ไฟล์ manifest.webmanifest สำหรับ PWA",language:"bash",code:`# 1. ติดตั้ง Tailscale บน Ubuntu VPS
curl -fsSL https://tailscale.com/install.sh | sh
sudo tailscale up

# 2. ดู Tailscale IP ของ VPS (เช่น 100.88.12.34)
tailscale ip -4

# 3. เปิด HTTPS เฉพาะในวง Tailnet ส่วนตัว (ไม่ต้องเปิดพอร์ต 443 สู่สาธารณะ)
sudo tailscale serve --bg http://127.0.0.1:8000

# --- ตัวอย่างไฟล์ public/manifest.webmanifest ---
# {
#   "name": "My Automation Ops",
#   "short_name": "OpsPanel",
#   "start_url": "/",
#   "display": "standalone",
#   "background_color": "#FAF9F5",
#   "theme_color": "#C84B24"
# }`,explanation:"`tailscale serve` สร้าง URL แบบ `https://<machine>.<tailnet>.ts.net` ที่เข้าได้เฉพาะอุปกรณ์ในบัญชี Tailscale ของคุณเท่านั้น ปลอดภัยและไม่ต้องจัดการ SSL เอง"},warnings:["เปิด 2FA บนบัญชีที่ผูกกับ Tailscale (Google/GitHub/Microsoft) เสมอ เพราะเป็นกุญแจเข้าสู่เครือข่าย VPS ทั้งหมดของคุณ","อย่าลืมตั้ง `tailscale set --auto-update` หรืออัปเดตแพ็กเกจสม่ำเสมอ"],references:[{title:"Tailscale Official Documentation",url:"https://tailscale.com/docs",type:"docs",lang:"EN",note:"คู่มือติดตั้ง Tailscale, ACLs และคำสั่ง `tailscale serve`"},{title:"MDN — Progressive Web Apps (PWA)",url:"https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps",type:"docs",lang:"EN",note:"มาตรฐานการทำเว็บให้ติดตั้งบน iOS/Android Home Screen"},{title:"web.dev — Modern Web & Mobile Best Practices",url:"https://web.dev/",type:"docs",lang:"EN",note:"แนวทางออกแบบ Responsive Web และ PWA ให้ลื่นไหลบนมือถือ"}]},{id:"m8-l2",title:"ทางเลือกที่ 2: Telegram Bot Controller (`/status`, `/run`, `/stop`, `/logs`)",summary:"คุมเซิร์ฟเวอร์และบอทผ่านแชต Telegram ด้วยคำสั่งสั้นๆ พร้อมล็อกสิทธิ์ด้วย Owner `chat_id` Whitelist",howItWorks:["สร้างบอทใหม่ผ่าน `@BotFather` บน Telegram เพื่อรับ `TELEGRAM_BOT_TOKEN` และดึง `chat_id` ส่วนตัวของคุณมาเก็บไว้ในไฟล์ `.env`","เขียน Decorator ตรวจสิทธิ์ `owner_only` ที่เทียบ `update.effective_user.id` กับ `ALLOWED_OWNER_IDS` ก่อนประมวลผลทุกคำสั่ง เพื่อกันคนแปลกหน้าแอบสั่งงานบอท","ผูกคำสั่งหลักเข้ากับ Backend API ภายใน: `/status` (ดูสถานะ Worker/คิว), `/run <task>` (สั่งรันงานใหม่), `/stop <job_id>` (ยกเลิกงาน), `/logs` (ดึง Log ล่าสุด 20 บรรทัด)","รัน Telegram Bot เป็น Service แยกใน `docker-compose.yml` ด้วย Long Polling (ไม่ต้องเปิดพอร์ต Webhook ออกสู่สาธารณะเลย)"],courseAngle:"นี่คือวิธีที่คนทำ Automation ตัวจริงนิยมใช้ที่สุด เพราะเปิดแชต Telegram แล้วพิมพ์ `/status` หรือกดปุ่ม Inline Keyboard ได้ภายใน 3 วินาที แม้สัญญาณเน็ตมือถือจะช้า",aiCapability:"full",aiCapabilityNote:"AI เขียนโค้ด `python-telegram-bot` พร้อม Inline Keyboard และ Whitelist ได้สมบูรณ์ในไม่กี่นาที คุณแค่สร้าง Token จาก `@BotFather` แล้วใส่ใน `.env`",tools:[{name:"python-telegram-bot",purpose:"ไลบรารี Async มาตรฐานสำหรับสร้าง Telegram Bot ด้วย Python",url:"https://docs.python-telegram-bot.org/"},{name:"Telegram Bot API",purpose:"เอกสารอ้างอิงคำสั่ง Webhook, Inline Keyboard และ BotFather",url:"https://core.telegram.org/bots/api"}],codeExample:{title:"Python Telegram Bot Controller พร้อม Owner chat_id Whitelist",language:"python",code:`import os
import httpx
from functools import wraps
from telegram import Update
from telegram.ext import ApplicationBuilder, CommandHandler, ContextTypes

BOT_TOKEN = os.environ["TELEGRAM_BOT_TOKEN"]
API_BASE = os.getenv("INTERNAL_API_URL", "http://api:8000")
API_TOKEN = os.environ["INTERNAL_API_TOKEN"]
OWNER_IDS = {int(x) for x in os.environ["TELEGRAM_OWNER_IDS"].split(",") if x.strip()}

def owner_only(func):
    @wraps(func)
    async def wrapper(update: Update, context: ContextTypes.DEFAULT_TYPE):
        uid = update.effective_user.id if update.effective_user else None
        if uid not in OWNER_IDS:
            if update.message:
                await update.message.reply_text("⛔ ไม่มีสิทธิ์ใช้งานบอทควบคุมนี้")
            return
        return await func(update, context)
    return wrapper

@owner_only
async def cmd_status(update: Update, context: ContextTypes.DEFAULT_TYPE):
    async with httpx.AsyncClient(timeout=5.0) as client:
        r = await client.get(f"{API_BASE}/api/health")
    await update.message.reply_text(f"สถานะระบบ: {r.status_code} -> {r.text}")

ALLOWED_TASKS = {"daily_sync", "refresh_reports", "health_digest"}

@owner_only
async def cmd_run(update: Update, context: ContextTypes.DEFAULT_TYPE):
    task_type = context.args[0] if context.args else "daily_sync"
    if task_type not in ALLOWED_TASKS:
        await update.message.reply_text(f"⛔ ไม่อนุญาตงาน '{task_type}' (อนุญาตเฉพาะ: {', '.join(sorted(ALLOWED_TASKS))})")
        return
    headers = {"Authorization": f"Bearer {API_TOKEN}"}
    async with httpx.AsyncClient(timeout=10.0) as client:
        r = await client.post(
            f"{API_BASE}/api/jobs",
            json={"task_type": task_type, "target_account": "main"},
            headers=headers,
        )
    await update.message.reply_text(f"ส่งงาน '{task_type}' แล้ว: {r.text}")

@owner_only
async def cmd_stop(update: Update, context: ContextTypes.DEFAULT_TYPE):
    if not context.args:
        await update.message.reply_text("วิธีใช้: /stop <job_id>")
        return
    job_id = context.args[0]
    await update.message.reply_text(f"ส่งคำสั่งหยุดงาน {job_id} เรียบร้อย")

@owner_only
async def cmd_logs(update: Update, context: ContextTypes.DEFAULT_TYPE):
    # ดึง 15 บรรทัดล่าสุดจากไฟล์ log ที่แชร์ผ่าน Volume
    log_path = os.getenv("BOT_LOG_PATH", "/var/log/app/worker.log")
    if not os.path.exists(log_path):
        await update.message.reply_text("ยังไม่มีไฟล์ Log")
        return
    with open(log_path, "r", encoding="utf-8", errors="ignore") as f:
        tail = "".join(f.readlines()[-15:])
    await update.message.reply_text(tail[-3500:] or "(ว่างเปล่า)")

def main():
    app = ApplicationBuilder().token(BOT_TOKEN).build()
    app.add_handler(CommandHandler("status", cmd_status))
    app.add_handler(CommandHandler("run", cmd_run))
    app.add_handler(CommandHandler("stop", cmd_stop))
    app.add_handler(CommandHandler("logs", cmd_logs))
    app.run_polling()

if __name__ == "__main__":
    main()`,explanation:"ทุกคำสั่งผ่าน Decorator `@owner_only` ที่เช็ก `TELEGRAM_OWNER_IDS` ก่อนเสมอ และคุยกับ FastAPI ผ่าน `http://api:8000` ภายใน Docker Network โดยไม่ต้องเปิดพอร์ตออกข้างนอก"},warnings:["ตรวจสิทธิ์จาก `effective_user.id` เสมอ (ไม่ใช่แค่ `chat_id` เพราะในกลุ่มใครก็พิมพ์ได้) และล็อก `/run` ด้วย `ALLOWED_TASKS` Allowlist ห้ามส่ง Argument เข้า Shell เด็ดขาด","Telegram จำกัดความยาวข้อความที่ 4,096 ตัวอักษร จึงควรตัดท้าย Log (`tail[-3500:]`) ก่อนส่งเสมอ"],references:[{title:"python-telegram-bot Documentation",url:"https://docs.python-telegram-bot.org/",type:"docs",lang:"EN",note:"คู่มือ Async Bot, CommandHandler และ InlineKeyboardMarkup"},{title:"Telegram Bot API Reference",url:"https://core.telegram.org/bots/api",type:"docs",lang:"EN",note:"ข้อจำกัดขนาดข้อความ Rate Limit และวิธีใช้ BotFather"},{title:"Telegram Mini Apps (Web Apps)",url:"https://core.telegram.org/bots/webapps",type:"docs",lang:"EN",note:"ต่อยอดเปิดหน้า Dashboard เล็กๆ ภายในแอป Telegram โดยตรง"}]},{id:"m8-l3",title:"ทางเลือกที่ 3: ระบบแจ้งเตือน Error และรายงานสรุปเข้า Telegram / LINE",summary:"ให้ระบบส่งสัญญาณเตือนทันทีเมื่อบอทพัง API เปลี่ยนโครงสร้าง หรือคิวค้าง พร้อมระบบกันส่งข้อความรัว (Alert Cooldown)",howItWorks:["สร้างฟังก์ชันกลาง `send_alert(level, title, detail)` ใน Worker และ API เพื่อส่งข้อความเข้า Telegram Bot หรือ LINE Messaging API (Push Message) เมื่อเกิด Exception สำคัญ","แยกช่องทางแจ้งเตือนเป็น 2 ระดับ: รายงานสรุปประจำวัน (Daily Digest เช่น วันนี้ทำงานสำเร็จกี่รายการ) และแจ้งเตือนฉุกเฉิน (Critical Alert เช่น HTTP 401/403 ต่อเนื่อง หรือดิสก์เต็ม)","ใส่ Cooldown / Deduplication ด้วย Redis (เช่น Error เดิมแจ้งซ้ำไม่เกิน 1 ครั้งต่อ 15 นาที) เพื่อป้องกัน Alert Storm ที่ทำให้มือถือสั่นไม่หยุดหรือโดนแบน Rate Limit","หมายเหตุสำหรับผู้ใช้ LINE: ปัจจุบัน LINE Notify ยุติบริการแล้ว ให้ใช้ LINE Messaging API (LINE Official Account) หรือ Telegram Bot แทน"],courseAngle:'ระบบ Automation ที่ดีต้อง "เงียบเวลาปกติ และดังทันทีเวลาพัง" เพื่อให้คุณไม่ต้องมานั่งเปิดจอเช็กเองทุกชั่วโมง',aiCapability:"full",aiCapabilityNote:"AI เขียนโมดูลแจ้งเตือนพร้อม Redis Cooldown และรูปแบบข้อความสรุปได้ครบถ้วน คุณเพียงนำ Token ของ Telegram หรือ LINE OA มาใส่ใน `.env`",tools:[{name:"Telegram Bot API",purpose:"ส่งแจ้งเตือนฟรี ไม่จำกัดโควต้ารายเดือนสำหรับการใช้งานส่วนตัว",url:"https://core.telegram.org/bots/api"},{name:"LINE Messaging API",purpose:"ส่ง Push Notification เข้า LINE Official Account แทน LINE Notify",url:"https://developers.line.biz/en/docs/messaging-api/"}],codeExample:{title:"Python Async Alert Helper (Telegram + LINE Messaging API + Cooldown)",language:"python",code:`import os
import time
import httpx

_LAST_SENT: dict[str, float] = {}

async def send_alert(alert_key: str, message: str, cooldown_sec: int = 900) -> bool:
    now = time.monotonic()
    if now - _LAST_SENT.get(alert_key, 0) < cooldown_sec:
        return False  # กันแจ้งเตือนซ้ำรัวๆ (Alert Storm)
    _LAST_SENT[alert_key] = now

    tg_token = os.getenv("TELEGRAM_BOT_TOKEN")
    tg_chat = os.getenv("TELEGRAM_ALERT_CHAT_ID")
    if tg_token and tg_chat:
        async with httpx.AsyncClient(timeout=8.0) as client:
            await client.post(
                f"https://api.telegram.org/bot{tg_token}/sendMessage",
                json={"chat_id": tg_chat, "text": message[:3900]},
            )
        return True

    # ทางเลือก LINE Messaging API (Push Message)
    line_token = os.getenv("LINE_CHANNEL_ACCESS_TOKEN")
    line_to = os.getenv("LINE_TARGET_USER_ID")
    if line_token and line_to:
        async with httpx.AsyncClient(timeout=8.0) as client:
            await client.post(
                "https://api.line.me/v2/bot/message/push",
                headers={"Authorization": f"Bearer {line_token}"},
                json={"to": line_to, "messages": [{"type": "text", "text": message[:4500]}]},
            )
        return True
    return False`,explanation:"ใช้ `alert_key` และ `cooldown_sec` ป้องกันการส่งข้อความซ้ำเมื่อบอทวนลูปพัง รองรับทั้ง Telegram (ฟรีไม่จำกัด) และ LINE Messaging API (มีโควต้าข้อความฟรีต่อเดือน)"},warnings:["ห้ามส่ง Exception ที่มีค่า Header `Authorization` หรือ API Key เต็มๆ เข้าห้องแชตแจ้งเตือนที่มีหลายคนอยู่ร่วมกัน","LINE Messaging API แบบแพ็กเกจฟรีมีโควต้าจำนวนข้อความ Push Message ต่อเดือน หากส่ง Alert ถี่มากควรใช้ Telegram เป็นช่องทางหลัก"],references:[{title:"LINE Messaging API Official Documentation",url:"https://developers.line.biz/en/docs/messaging-api/",type:"docs",lang:"EN",note:"วิธีสร้าง Channel Access Token และส่ง Push Message"},{title:"Telegram Bot API — sendMessage",url:"https://core.telegram.org/bots/api#sendmessage",type:"docs",lang:"EN",note:"รูปแบบพารามิเตอร์และการจัดฟอร์แมตข้อความแจ้งเตือน"},{title:"Uptime Kuma — Notification Providers",url:"https://github.com/louislam/uptime-kuma/wiki",type:"github",lang:"EN",note:"เชื่อมแจ้งเตือนระบบล่มไปยัง Telegram / LINE / Discord โดยไม่ต้องเขียนโค้ดเพิ่ม"},{title:"สมาคมโปรแกรมเมอร์ไทย — LINE Messaging API & Dev Community (TH)",url:"https://www.youtube.com/@ThaiProgrammer",type:"youtube",lang:"TH",note:"ความรู้การเชื่อมต่อ LINE Messaging API และสถาปัตยกรรมซอฟต์แวร์จากนักพัฒนาไทย"}]}]}];export{t as a,e as m};
