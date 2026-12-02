const LECTURE_QUIZZES = {
  lec1: [
    {
      question: "โปรโตคอลหลักที่ระบบ Internet ใช้สื่อสารกันคือข้อใด?",
      options: ["HTTP/FTP", "TCP/IP", "DNS/URL", "SMTP/HTML"],
      answer: 1,
      explanation: "Internet ใช้มาตรฐานการสื่อสาร TCP/IP โดย TCP แบ่ง/ประกอบ Packet และ IP นำทาง Packet ไปปลายทาง"
    },
    {
      question: "อุปกรณ์ใดทำหน้าที่เชื่อมต่อเครือข่าย 2 เครือข่ายเข้าด้วยกัน?",
      options: ["Firewall", "Client", "Router / Gateway", "DNS Server"],
      answer: 2,
      explanation: "Router / Gateway เชื่อม 2 เครือข่ายเข้าด้วยกัน ส่วน Firewall จัดการความปลอดภัยเข้า-ออก"
    },
    {
      question: "ในระบบ IPv4 ตัวเลขแต่ละชุด (Octet) ใน ###.###.###.### มีค่าได้ตั้งแต่เท่าใดถึงเท่าใด?",
      options: ["0 ถึง 127", "1 ถึง 256", "0 ถึง 255", "0 ถึง 512"],
      answer: 2,
      explanation: "IPv4 แต่ละ Octet มีขนาด 8 บิต จึงมีค่าได้ตั้งแต่ 0 ถึง 255 (2^8 ค่า)"
    },
    {
      question: "หมายเลข Port มาตรฐานของ HTTP, FTP, Telnet และ SMTP คือข้อใดตามลำดับ?",
      options: ["80, 21, 23, 25", "80, 22, 23, 25", "443, 21, 25, 23", "8080, 21, 23, 110"],
      answer: 0,
      explanation: "HTTP = 80, FTP = 21, Telnet = 23, SMTP = 25"
    },
    {
      question: "DNS (Domain Name Server) มีหน้าที่หลักคืออะไร?",
      options: ["เข้ารหัสข้อมูลระหว่าง Browser กับ Server", "แปลงชื่อ Domain Name เป็น IP Address", "บีบอัดไฟล์ HTML ให้เล็กลง", "จัดเก็บคุกกี้ของเว็บไซต์"],
      answer: 1,
      explanation: "DNS ทำหน้าที่ Map/แปลง Domain Name (เช่น www.google.com) เป็น IP Address"
    },
    {
      question: "จาก URL: http://john:secret@www.example.com:8080/demo/index.html ส่วนใดคือ Port และ Path?",
      options: ["Port = 80, Path = /demo", "Port = 8080, Path = /demo/index.html", "Port = example.com, Path = 8080", "Port = secret, Path = /index.html"],
      answer: 1,
      explanation: "หลัง : คือ Port (8080) และต่อจาก Port คือ Path (/demo/index.html)"
    },
    {
      question: "ใครคือผู้คิดค้น World Wide Web (WWW) และ HTML?",
      options: ["Vint Cerf", "Brendan Eich", "Tim Berners-Lee", "Linus Torvalds"],
      answer: 2,
      explanation: "Tim Berners-Lee เป็นผู้สร้าง HTML (1991) และนำเสนอ WWW (1992)"
    },
    {
      question: "แท็กใดต้องวางไว้เป็นบรรทัดแรกสุดของเอกสาร HTML5 ก่อนแท็ก <html>?",
      options: ["<head>", "<meta charset='utf-8'>", "<!DOCTYPE html>", "<title>"],
      answer: 2,
      explanation: "<!DOCTYPE html> ต้องอยู่อันแรกสุดเพื่อประกาศว่าเป็นเอกสาร HTML5"
    },
    {
      question: "ข้อใดกล่าวถูกต้องเกี่ยวกับกฎไวยากรณ์ของ HTML?",
      options: [
        "สามารถปิดแท็กสลับลำดับกันได้ เช่น <p><b>hi</p></b>",
        "หาก Browser เจอแท็กที่ไม่รู้จัก จะเพิกเฉย (Ignore) โดยไม่แจ้ง Error",
        "ชื่อแท็กต้องเขียนด้วยตัวพิมพ์ใหญ่เท่านั้น",
        "ทุกแท็กใน HTML ต้องมีแท็กปิดเสมอ"
      ],
      answer: 1,
      explanation: "Browser จะข้ามแท็กที่ไม่รู้จักโดยไม่ Error, แท็กห้ามซ้อนเหลื่อมกัน, HTML ไม่สนตัวพิมพ์เล็ก/ใหญ่ และบางแท็กเช่น <br>, <img> ไม่มีแท็กปิด"
    },
    {
      question: "ข้อใดคือการเขียน HTML Comment ที่ถูกต้อง?",
      options: ["<!-- comment --!>", "/* comment */", "<!-- comment -->", "// comment"],
      answer: 2,
      explanation: "HTML Comment ใช้ <!-- ... --> โดยเครื่องหมาย ! มีเฉพาะฝั่งเปิดเท่านั้น"
    },
    {
      question: "หากพิมพ์เว้นวรรคติดกัน 10 ช่องในแท็ก <p>...</p> บนหน้าเว็บจะแสดงผลอย่างไร?",
      options: [
        "แสดงเว้นวรรค 10 ช่องตามที่พิมพ์",
        "ยุบเหลือเว้นวรรคเพียง 1 ช่อง",
        "ขึ้นบรรทัดใหม่ 10 ครั้ง",
        "เกิด Syntax Error"
      ],
      answer: 1,
      explanation: "Browser จะยุบช่องว่างและขึ้นบรรทัดใหม่ที่ติดกันในโค้ด HTML ให้เหลือเพียงช่องว่างเดียว"
    },
    {
      question: "ลิงก์สำหรับส่งอีเมลใน HTML ใช้รูปแบบใด?",
      options: ["<a href='email:a@b.com'>", "<a href='mailto:a@b.com'>", "<a src='mailto:a@b.com'>", "<mail to='a@b.com'>"],
      answer: 1,
      explanation: "ใช้ attribute href ร่วมกับโปรโตคอล mailto: เช่น href='mailto:abc@example.com'"
    },
    {
      question: "Definition List (<dl>) ใช้แท็กใดคู่กันข้างใน?",
      options: ["<li> และ <ul>", "<dt> และ <dd>", "<th> และ <td>", "<ol> และ <li>"],
      answer: 1,
      explanation: "<dl> ใช้ <dt> (Definition Term) คู่กับ <dd> (Definition Description)"
    },
    {
      question: "Character Entity ใดที่ใช้แสดงเครื่องหมาย < และ © ตามลำดับ?",
      options: ["&lt; และ &copy;", "&gt; และ &reg;", "&less; และ &c;", "&amp; และ &sect;"],
      answer: 0,
      explanation: "&lt; คือเครื่องหมาย < (less than) และ &copy; คือ © (copyright)"
    },
    {
      question: "ข้อใดถูกต้องเกี่ยวกับแท็กตาราง <th> และ <td>?",
      options: [
        "<th> แสดงตัวปกติชิดซ้าย ส่วน <td> ตัวหนาจัดกลาง",
        "<th> แสดงตัวหนาและจัดกึ่งกลางเป็นค่าเริ่มต้น ส่วน <td> แสดงปกติชิดซ้าย",
        "ตาราง HTML มีเส้นขอบสีดำให้เองโดยอัตโนมัติ",
        "colspan='3' ใช้รวมเซลล์ 3 แถวลงด้านล่าง"
      ],
      answer: 1,
      explanation: "<th> จะตัวหนาและจัดกลางอัตโนมัติ, ตารางไม่มีเส้นขอบเริ่มต้น และ colspan รวมคอลัมน์ไปทางขวา (rowspan รวมแถวลงล่าง)"
    }
  ],

  lec2: [
    {
      question: "รูปแบบไฟล์เสียงใดที่แท็ก <audio> ใน HTML5 รองรับ?",
      options: ["MP3, WAV, OGG", "MP4, AVI, MKV", "PSD, AI, SVG", "FLAC, WMA, AAC เท่านั้น"],
      answer: 0,
      explanation: "ตามสไลด์ HTML5 <audio> รองรับ MP3, WAV และ OGG"
    },
    {
      question: "Attribute ใดของ <video> ที่ใช้แสดงปุ่ม Play/Pause และปรับเสียง?",
      options: ["autoplay", "controls", "source", "player"],
      answer: 1,
      explanation: "controls ใช้แสดงตัวควบคุมสื่อ (play/pause/volume) ส่วน autoplay ให้เล่นอัตโนมัติ"
    },
    {
      question: "ในการฝังวิดีโอ YouTube ด้วย <iframe> URL ต้องอยู่ในรูปแบบใด?",
      options: ["https://www.youtube.com/watch?v=ID", "https://www.youtube.com/embed/ID", "https://youtu.be/ID", "https://www.youtube.com/video/ID"],
      answer: 1,
      explanation: "การฝังผ่าน <iframe> ต้องใช้ path /embed/VIDEO_ID"
    },
    {
      question: "แท็กใดใช้จัดกลุ่ม Element ในฟอร์มพร้อมตีกรอบและใส่หัวข้อกรอบ?",
      options: ["<section> และ <header>", "<fieldset> และ <legend>", "<label> และ <select>", "<group> และ <caption>"],
      answer: 1,
      explanation: "<fieldset> ตีกรอบจัดกลุ่มฟอร์ม และ <legend> เป็นชื่อหัวข้อของกรอบนั้น"
    },
    {
      question: "ถ้าต้องการให้ผู้ใช้เลือก Radio Button ได้เพียง 1 ตัวเลือกจากหลายตัวเลือก ต้องทำอย่างไร?",
      options: [
        "ตั้งค่า id ให้เหมือนกันทุกตัว",
        "ตั้งค่า name ให้เหมือนกันทุกตัว",
        "ตั้งค่า value ให้เหมือนกันทุกตัว",
        "ใส่ checked ทุกตัว"
      ],
      answer: 1,
      explanation: "Radio Button ที่มี attribute name เหมือนกันจะถูกจัดอยู่ในกลุ่มเดียวกัน ทำให้เลือกได้เพียง 1 ค่า"
    },
    {
      question: "ปุ่ม <button> มี type กี่แบบ และแบบใดที่ส่งข้อมูลฟอร์มไปยัง action?",
      options: ["2 แบบ, type='send'", "3 แบบ (button, reset, submit), type='submit'", "3 แบบ (click, clear, post), type='post'", "1 แบบ, type='submit'"],
      answer: 1,
      explanation: "<button> มี 3 ชนิดคือ button (ทั่วไป), reset (ล้างฟอร์ม), submit (ส่งข้อมูลไปยัง action)"
    },
    {
      question: "Attribute ใดบังคับให้ผู้ใช้ต้องกรอกช่องนั้นให้ครบก่อนกด Submit?",
      options: ["placeholder", "pattern", "required", "title"],
      answer: 2,
      explanation: "required บังคับให้ช่อง input ต้องมีข้อมูลก่อนจึงจะส่งฟอร์มได้"
    },
    {
      question: "Regex pattern='[A-Za-z]{3}' ยอมรับข้อความใดต่อไปนี้?",
      options: ["TH1", "THA", "THAI", "th"],
      answer: 1,
      explanation: "[A-Za-z]{3} หมายถึงตัวอักษรภาษาอังกฤษพิมพ์ใหญ่หรือเล็กจำนวน 3 ตัวพอดี (เช่น THA)"
    },
    {
      question: "Regex pattern='[A-Z]{5,}' มีความหมายตรงกับข้อใด?",
      options: ["ตัวพิมพ์ใหญ่ไม่เกิน 5 ตัว", "ตัวพิมพ์ใหญ่ 5 ตัวขึ้นไป", "อักขระใดๆ 5 ตัวขึ้นไป", "ตัวเลข 5 ตัวขึ้นไป"],
      answer: 1,
      explanation: "{5,} หมายถึง 5 ตัวขึ้นไป และ [A-Z] คือตัวอักษรพิมพ์ใหญ่เท่านั้น"
    },
    {
      question: "Regex pattern='.{2,4}' ยอมรับข้อความใด?",
      options: ["A", "Wh@+", "Hello", "12345"],
      answer: 1,
      explanation: ".{2,4} หมายถึงอักขระใดๆ ความยาว 2 ถึง 4 ตัว ดังนั้น Wh@+ (4 ตัว) จึงผ่าน"
    },
    {
      question: "เมื่อกด Submit ฟอร์มที่มี method='GET' ข้อมูลจะถูกส่งไปอย่างไร?",
      options: [
        "ซ่อนใน HTTP Packet Body",
        "ต่อท้าย URL เป็นคู่ name=value (Query String)",
        "ส่งผ่าน Cookie เสมอ",
        "บันทึกลง localStorage"
      ],
      answer: 1,
      explanation: "GET ส่งข้อมูลผ่าน URL path เช่น somewhere.html?fname=John&lname=Doe ส่วน POST ส่งใน HTTP Packet"
    },
    {
      question: "การส่งฟอร์มด้วย method='POST' แตกต่างจาก GET อย่างไร?",
      options: [
        "POST แสดงข้อมูลบน URL ชัดเจน",
        "POST แพ็กข้อมูลไว้ใน HTTP Packet ไม่โชว์บน URL",
        "POST ไม่สามารถส่งข้อมูลจาก <textarea> ได้",
        "POST ไม่ทำ Form Validation"
      ],
      answer: 1,
      explanation: "POST จะแพ็กข้อมูลใน HTTP Packet Body จึงไม่ปรากฏบน URL"
    },
    {
      question: "ประโยชน์หลักของการใช้ HTML5 Semantic Elements (เช่น <header>, <nav>, <footer>) คืออะไร?",
      options: [
        "ทำให้หน้าเว็บโหลดเร็วขึ้น 10 เท่า",
        "ช่วยให้ Screen Reader และ Search Engine เข้าใจโครงสร้างและจัด Layout ร่วมกับ CSS ได้ดี",
        "แทนที่ JavaScript ได้ทั้งหมด",
        "ป้องกันการโจมตีแบบ SQL Injection"
      ],
      answer: 1,
      explanation: "Semantic tags สื่อความหมายของโครงสร้าง ทำให้ Search Engine (SEO) และ Screen Reader เข้าใจหน้าเว็บ"
    },
    {
      question: "แท็กใดเหมาะกับเนื้อหาที่สมบูรณ์และอยู่ได้ด้วยตัวเอง (Independent, self-contained) เช่น บทความหรือโพสต์ข่าว?",
      options: ["<aside>", "<nav>", "<article>", "<fieldset>"],
      answer: 2,
      explanation: "<article> ใช้สำหรับเนื้อหาที่สมบูรณ์ในตัวเอง เช่น blog post, news feed, comment"
    },
    {
      question: "ข้อใดกล่าวถูกต้องเกี่ยวกับการซ้อนแท็ก <article> และ <section>?",
      options: [
        "<article> ต้องอยู่ข้างนอก <section> เสมอ",
        "<section> ต้องอยู่ข้างนอก <article> เสมอ",
        "สามารถซ้อนกันได้ทั้งสองแบบ (<article> ใน <section> หรือ <section> ใน <article>)",
        "ห้ามใช้ร่วมกันในหน้าเว็บเดียวกัน"
      ],
      answer: 2,
      explanation: "ในสไลด์เน้นย้ำว่า <article> อยู่ inside <section> ได้ และ <section> ก็อยู่ inside <article> ได้เช่นกัน"
    }
  ],

  lec3: [
    {
      question: "ไวยากรณ์ Comment ในไฟล์ CSS ใช้สัญลักษณ์ใด?",
      options: ["<!-- ... -->", "// ...", "/* ... */", "# ..."],
      answer: 2,
      explanation: "CSS ใช้ /* ... */ สำหรับ Comment เท่านั้น"
    },
    {
      question: "Selector ใดใช้เลือกทุก Element ในหน้าเว็บ?",
      options: ["all", "*", "html", "body"],
      answer: 1,
      explanation: "* คือ Universal Selector ที่เลือกทุก Element ในเอกสาร HTML"
    },
    {
      question: "หากต้องการให้แท็ก <p> หนึ่งตัวมีทั้งคลาส line และ red ต้องเขียนใน HTML อย่างไร?",
      options: ["<p class='line, red'>", "<p class='line red'>", "<p class='line' class='red'>", "<p id='line red'>"],
      answer: 1,
      explanation: "การใส่หลาย class ใน HTML ให้คั่นชื่อ class ด้วยเว้นวรรค เช่น class='line red'"
    },
    {
      question: "Selector 'article p' หมายถึงข้อใด?",
      options: [
        "เลือก <article> และ <p> ทั้งหมด",
        "เลือก <p> ทุกตัวที่อยู่ภายใน <article> (Descendant)",
        "เลือก <article> ที่อยู่ภายใน <p>",
        "เลือก <p> เฉพาะตัวที่มี id='article'"
      ],
      answer: 1,
      explanation: "การเว้นวรรค (article p) เป็น Descendant Combinator เลือก <p> ทุกตัวที่ซ้อนอยู่ใต้ <article>"
    },
    {
      question: "Pseudo-class ใดทำงานเมื่อผู้ใช้เอาเมาส์ไปชี้ที่ลิงก์?",
      options: ["a:active", "a:visited", "a:hover", "a:focus"],
      answer: 2,
      explanation: "a:hover คือสถานะเมื่อเมาส์ชี้ (mouse-over) ส่วน a:active คือตอนกำลังกดคลิก"
    },
    {
      question: "ลำดับความสำคัญ (Specificity) ของ Selector จากมากไปน้อยข้อใดถูกต้อง?",
      options: [
        "Element > Class > ID",
        "ID > Class > Element",
        "Class > ID > Element",
        "ID > Element > Class"
      ],
      answer: 1,
      explanation: "ID selector (#id) > Class selector (.class) > Element selector (tag)"
    },
    {
      question: "จากโค้ด: #header {bg:blue;} | h1.green {bg:green;} | h1 {bg:yellow;} | .red {bg:red;} เมื่อใช้กับ <h1 id='blue' class='green'> จะได้พื้นหลังสีใด?",
      options: ["blue", "green", "yellow", "red"],
      answer: 1,
      explanation: "#header และ .red ไม่ตรงกับ element นี้ ส่วน h1.green เจาะจงกว่า h1 เฉยๆ จึงชนะได้สี green"
    },
    {
      question: "ลำดับความสำคัญของการใส่ CSS ทั้ง 3 วิธี (Cascading Order) ข้อใดถูกต้อง?",
      options: [
        "External > Internal > Inline",
        "Internal > External > Inline",
        "Inline > Internal ≈ External > Browser Default",
        "Browser Default > Inline > External"
      ],
      answer: 2,
      explanation: "Inline CSS ชนะเสมอ ส่วน Internal และ External มีศักดิ์เท่ากัน (อันที่มาทีหลังทับอันก่อน)"
    },
    {
      question: "ถ้าใน <head> มี <style>.colored{color:red;}</style> อยู่ด้านบน และมี <link rel='stylesheet' href='my.css'> (ที่มี .colored{color:blue;}) อยู่ด้านล่าง ข้อความ class='colored' จะเป็นสีใด?",
      options: ["red", "blue", "black", "ไม่แสดงสี"],
      answer: 1,
      explanation: "เมื่อ Specificity เท่ากัน (.colored เหมือนกัน) External กับ Internal มีศักดิ์เท่ากัน ตัวที่อยู่ทีหลัง (<link>) จึงชนะได้สี blue"
    },
    {
      question: "ลำดับชั้นของ CSS Box Model จาก 'ในสุด' ออกไป 'นอกสุด' คือข้อใด?",
      options: [
        "Margin → Border → Padding → Content",
        "Content → Margin → Border → Padding",
        "Content → Padding → Border → Margin",
        "Padding → Content → Border → Margin"
      ],
      answer: 2,
      explanation: "Box Model เรียงจากในสุดออกนอกสุดคือ Content → Padding → Border → Margin"
    },
    {
      question: "ข้อใดคือหน่วยวัดแบบ Relative (ยืดหยุ่นตามหน้าจอหรือฟอนต์) ทั้งหมด?",
      options: ["px, pt, cm", "em, rem, %", "in, mm, px", "pt, em, mm"],
      answer: 1,
      explanation: "px, pt, cm, mm, in เป็น Absolute (ตายตัว) ส่วน em, rem, vm, % เป็น Relative"
    },
    {
      question: "คำสั่ง CSS ใดใช้จัด Element แบบ Block ให้กึ่งกลางแนวนอนของหน้าจอ?",
      options: ["text-align: center;", "width: 80%; margin: auto;", "float: center;", "padding: auto;"],
      answer: 1,
      explanation: "กำหนดความกว้าง (เช่น width: 80%) ร่วมกับ margin: auto; จะจัดกล่องให้อยู่กึ่งกลางแนวนอน"
    },
    {
      question: "คุณสมบัติ CSS ใดที่ใช้ลบเส้นใต้ของแท็ก <a> ออก?",
      options: ["font-style: none;", "text-decoration: none;", "border-style: hidden;", "underline: false;"],
      answer: 1,
      explanation: "text-decoration: none; ใช้ลบเส้นใต้ของลิงก์ <a>"
    },
    {
      question: "คำสั่ง clear: both; มีหน้าที่อะไร?",
      options: [
        "ลบสีพื้นหลังทั้งหมด",
        "ป้องกันไม่ให้ Element ที่มี float ทางซ้ายหรือขวาไหลมาซ้อนทับ",
        "ล้างข้อมูลในฟอร์ม",
        "ซ่อนเส้นขอบตาราง"
      ],
      answer: 1,
      explanation: "clear: both; ป้องกันไม่ให้ floating elements ทั้งด้านซ้ายและขวาขึ้นมาอยู่ข้างๆ"
    },
    {
      question: "รหัสสี Hex #00FF00 แทนสีใด?",
      options: ["Red", "Green", "Blue", "Cyan"],
      answer: 1,
      explanation: "RGB Hex: #FF0000 = Red, #00FF00 = Green, #0000FF = Blue"
    }
  ],

  lec4: [
    {
      question: "จาก 5 วิธีสร้าง Layout หลายคอลัมน์ วิธีใดที่สไลด์ระบุว่า 'ไม่แนะนำ' ให้ใช้จัดหน้าเว็บ?",
      options: ["CSS Flexbox", "CSS Grid", "HTML Tables", "CSS Framework"],
      answer: 2,
      explanation: "HTML Tables ออกแบบมาสำหรับข้อมูลตาราง (Tabular data) ไม่แนะนำให้ใช้จัด Layout หน้าเว็บ"
    },
    {
      question: "เทคนิค Clearfix สำหรับการทำ Layout ด้วย float มักใช้ Pseudo-element ใดกับตัวแม่ (.row)?",
      options: [".row::before", ".row::after { content: ''; display: table; clear: both; }", ".row:hover", ".row::first-line"],
      answer: 1,
      explanation: "ใช้ .row::after ร่วมกับ content: ''; display: table; clear: both; เพื่อเคลียร์ float หลังจบแถว"
    },
    {
      question: "ในการใช้ CSS Flexbox ต้องกำหนด property ใดที่ Element ตัวแม่ (Flex Container)?",
      options: ["display: block;", "display: flex;", "flex-item: true;", "position: flex;"],
      answer: 1,
      explanation: "ต้องใส่ display: flex; ที่ Container เพื่อเปิดใช้งาน Flexbox กับลูกโดยตรง"
    },
    {
      question: "Property ใดของ Flexbox ที่ใช้จัดเรียง Item ตามแนวแกนหลัก (Main Axis) เช่น space-between หรือ center?",
      options: ["align-items", "flex-wrap", "justify-content", "flex-direction"],
      answer: 2,
      explanation: "justify-content จัดแนวแกนหลัก (เช่น flex-start, center, space-between, space-around) ส่วน align-items จัดแกนขวาง"
    },
    {
      question: "หากต้องการให้ Flex Items ขึ้นบรรทัดใหม่ได้เมื่อพื้นที่ไม่พอ ต้องใช้คำสั่งใด?",
      options: ["flex-direction: column;", "flex-wrap: wrap;", "justify-content: space-evenly;", "overflow: wrap;"],
      answer: 1,
      explanation: "flex-wrap: wrap; ช่วยให้ items พับขึ้นบรรทัดใหม่แทนที่จะบีบอยู่ในบรรทัดเดียว (nowrap)"
    },
    {
      question: "Tag ใดที่บังคับต้องใส่ใน <head> เพื่อให้หน้าเว็บ Responsive ทำงานบนมือถือได้ถูกต้อง?",
      options: [
        "<meta name='responsive' content='true'>",
        "<meta name='viewport' content='width=device-width, initial-scale=1.0'>",
        "<link rel='viewport' href='mobile.css'>",
        "<meta charset='mobile'>"
      ],
      answer: 1,
      explanation: "<meta name='viewport' content='width=device-width, initial-scale=1.0'> ทำให้ความกว้างหน้าเว็บตรงกับหน้าจออุปกรณ์"
    },
    {
      question: "แนวคิด 'Mobile-First Approach' ใน Responsive Web Design หมายถึงอะไร?",
      options: [
        "ออกแบบให้ใช้ได้เฉพาะบนมือถือเท่านั้น",
        "เขียน CSS สำหรับจอมือถือก่อน แล้วใช้ Media Query (min-width) ปรับเมื่อจอใหญ่ขึ้น",
        "เขียน CSS สำหรับจอ Desktop ก่อน แล้วใช้ max-width ย่อลง",
        "บังคับให้ผู้ใช้เปิดในโหมดแนวนอน"
      ],
      answer: 1,
      explanation: "Mobile-First ออกแบบให้จอมือถือก่อน (เช่น flex-direction: column) แล้วค่อยใช้ @media (min-width: ...) ขยายสำหรับจอใหญ่"
    },
    {
      question: "@media screen and (max-width: 768px) จะทำงานเมื่อใด?",
      options: [
        "เมื่อความกว้างหน้าจอ >= 768px",
        "เมื่อความกว้างหน้าจอ <= 768px",
        "เมื่อความสูงหน้าจอ == 768px",
        "เฉพาะตอนสั่งพิมพ์เอกสาร"
      ],
      answer: 1,
      explanation: "max-width: 768px หมายถึงหน้าจอที่มีความกว้างไม่เกิน (<=) 768px"
    },
    {
      question: "ระบบ Grid ของ Bootstrap 5 แบ่งความกว้างออกเป็นกี่คอลัมน์ต่อ 1 แถว?",
      options: ["6 คอลัมน์", "8 คอลัมน์", "12 คอลัมน์", "16 คอลัมน์"],
      answer: 2,
      explanation: "Bootstrap Grid System สร้างบน Flexbox และอนุญาตสูงสุด 12 คอลัมน์ต่อ 1 row"
    },
    {
      question: "ลำดับชั้นโครงสร้างที่ถูกต้องของ Bootstrap Grid คือข้อใด?",
      options: [
        "row → container → col → content",
        "container → row → col → content",
        "col → row → container → content",
        "container → col → row → content"
      ],
      answer: 1,
      explanation: "ลำดับที่ถูกต้องคือ Container (.container / .container-fluid) → Row (.row) → Column (.col-*)"
    },
    {
      question: "ความแตกต่างระหว่าง .container กับ .container-fluid ใน Bootstrap 5 คือข้อใด?",
      options: [
        ".container กว้าง 100% ตลอดเวลา, .container-fluid มี max-width ตาม Breakpoint",
        ".container มี max-width ปรับตาม Breakpoint, .container-fluid กว้าง 100% ทุกขนาดจอ",
        ".container ใช้ได้เฉพาะใน <footer>",
        "ไม่มีความแตกต่างกัน"
      ],
      answer: 1,
      explanation: ".container กำหนด responsive max-width ตาม breakpoint ส่วน .container-fluid กว้าง 100% เสมอ"
    },
    {
      question: "ใน Bootstrap 5 คลาส .col-sm-6 สองอันใน .row เดียวกัน จะเริ่มเรียงข้างกันที่ความกว้างหน้าจอเท่าใดขึ้นไป?",
      options: ["320px", "576px", "768px", "1200px"],
      answer: 1,
      explanation: "sm breakpoint ใน Bootstrap 5 คือ >= 576px (ถ้าน้อยกว่า 576px จะซ้อนกันแนวตั้ง)"
    },
    {
      question: "หากใส่ <div class='col-sm-8'> และ <div class='col-sm-6'> ใน .row เดียวกัน จะเกิดอะไรขึ้น?",
      options: [
        "ทั้งคู่จะบีบให้อยู่แถวเดียวกันพอดี",
        "ผลรวมเกิน 12 คอลัมน์ (8+6=14) ทำให้คอลัมน์หลังตกลงไปขึ้นแถวใหม่",
        "เกิด Error หน้าเว็บไม่แสดงผล",
        "Bootstrap จะตัดเหลือ 12 อัตโนมัติ"
      ],
      answer: 1,
      explanation: "ผลรวมคอลัมน์ใน 1 row ต้องไม่เกิน 12 หากเกินคอลัมน์ที่เกินจะขึ้นบรรทัดใหม่"
    },
    {
      question: "ข้อใดคือตัวอย่าง CSS Frameworks ที่ถูกกล่าวถึงในสไลด์?",
      options: [
        "Bootstrap, Tailwind CSS, Bulma, UIkit",
        "React, Angular, Vue",
        "Express, Django, Laravel",
        "MySQL, MongoDB, Redis"
      ],
      answer: 0,
      explanation: "สไลด์ระบุชื่อ CSS Frameworks ได้แก่ Bootstrap, Tailwind CSS, Bulma และ UIkit"
    },
    {
      question: "ใน Chrome/Edge เครื่องมือใดที่สไลด์แนะนำให้ใช้ทดสอบหน้าเว็บ Responsive บนขนาดหน้าจอต่างๆ?",
      options: ["Task Manager", "Browser Developer Tools (Device Toggle)", "W3C Validator", "Postman"],
      answer: 1,
      explanation: "ใช้ Browser Developer Tools เปิดโหมดจำลองอุปกรณ์/หน้าจอเพื่อทดสอบ Media Queries"
    }
  ],
  lec5: [
    {
      question: "ข้อใดกล่าวถูกต้องเกี่ยวกับการเชื่อมต่อไฟล์ JavaScript ภายนอก (.js) กับ HTML?",
      options: [
        "ต้องใส่แท็ก <script> ครอบโค้ดไว้ข้างในไฟล์ .js ด้วย",
        "ใช้ <script src='myScript.js'></script> และห้ามใส่แท็ก <script> ในไฟล์ .js",
        "ใส่ได้เฉพาะในแท็ก <body> เท่านั้น",
        "ต้องคอมไพล์ไฟล์ .js ก่อนเปิดใน Browser"
      ],
      answer: 1,
      explanation: "JS เป็น Interpreted language และในไฟล์ .js ต้องเป็นโค้ด JS ล้วน ห้ามมีแท็ก <script>"
    },
    {
      question: "คีย์ลัดสำหรับเปิด Developer Console บน Windows และ macOS คือข้อใด?",
      options: [
        "F5 และ Cmd+R",
        "F12 และ Option + Cmd + J",
        "Ctrl+S และ Cmd+S",
        "Alt+F4 และ Cmd+Q"
      ],
      answer: 1,
      explanation: "Windows กด F12 ส่วน macOS กด Option + Cmd + J"
    },
    {
      question: "ผลลัพธ์ของโค้ด: var number = 1; { var number = 4; } console.log(number); คือข้อใด?",
      options: ["1", "4", "undefined", "SyntaxError"],
      answer: 1,
      explanation: "var ไม่มี Block scope ดังนั้น var number = 4 ใน {...} จะทับค่า number ด้านนอก ทำให้ได้ 4"
    },
    {
      question: "ผลลัพธ์ของโค้ด: let number = 2; { let number = 5; } console.log(number); คือข้อใด?",
      options: ["2", "5", "undefined", "ReferenceError"],
      answer: 0,
      explanation: "let เป็น Block scope ตัวแปรข้างใน {...} แยกจากข้างนอก จึงพิมพ์ค่าข้างนอกคือ 2"
    },
    {
      question: "ข้อใดคือความแตกต่างระหว่าง let และ const?",
      options: [
        "let เป็น Global scope, const เป็น Block scope",
        "let เปลี่ยนค่าทีหลังได้, const เปลี่ยนค่าและประกาศซ้ำไม่ได้",
        "let ประกาศซ้ำใน scope เดิมได้, const ประกาศซ้ำไม่ได้",
        "ไม่มีความแตกต่างกัน"
      ],
      answer: 1,
      explanation: "ทั้ง let และ const เป็น Block scope และประกาศซ้ำใน scope เดิมไม่ได้ แต่ let เปลี่ยนค่าได้ ส่วน const เปลี่ยนค่าไม่ได้"
    },
    {
      question: "Data Types ทั้ง 6 ชนิดใน JavaScript ตามสไลด์คือข้อใด?",
      options: [
        "int, float, char, boolean, array, object",
        "Boolean, Number, String, Null, Undefined, Object",
        "String, Number, Date, Math, Array, Function",
        "Boolean, Integer, Double, String, Void, Class"
      ],
      answer: 1,
      explanation: "6 Data Types ใน JS ได้แก่ Boolean, Number, String, Null, Undefined และ Object"
    },
    {
      question: "หากประกาศ var x; โดยยังไม่กำหนดค่า ตัวแปร x จะมีค่าเริ่มต้นเป็นอะไร?",
      options: ["null", "0", "undefined", "NaN"],
      answer: 2,
      explanation: "ตัวแปรที่ประกาศแต่ยังไม่ได้กำหนดค่า จะมีค่าเป็น undefined"
    },
    {
      question: "หากทำ aCandidate = wudhichart; (โดย wudhichart เป็น Object) แล้วแก้ wudhichart.age = 40; ค่า aCandidate.age จะเป็นอย่างไร?",
      options: [
        "ยังเป็นค่าเดิมไม่เปลี่ยน",
        "เปลี่ยนเป็น 40 ด้วย เพราะชี้ไปยัง Object ก้อนเดียวกัน (Reference)",
        "เป็น undefined",
        "เกิด TypeError"
      ],
      answer: 1,
      explanation: "การ assign Object เป็นการคัดลอก Reference จึงชี้ Object ตัวเดียวกัน"
    },
    {
      question: "หาก Property ของ Object มีเว้นวรรค เช่น 'parking permit' ต้องเข้าถึงอย่างไร?",
      options: [
        "obj.parking permit",
        "obj['parking permit']",
        "obj->'parking permit'",
        "obj.get('parking permit')"
      ],
      answer: 1,
      explanation: "Property ที่มีเว้นวรรคหรือชื่อเป็นตัวแปรต้องเข้าถึงด้วย Bracket notation เช่น obj['parking permit']"
    },
    {
      question: "ผลลัพธ์ของ Number.parseInt('10.569') และ Number.parseInt('Hello') คือข้อใด?",
      options: ["11 และ 0", "10 และ NaN", "10.569 และ null", "10 และ undefined"],
      answer: 1,
      explanation: "parseInt('10.569') ตัดทศนิยมได้ 10 ส่วน parseInt('Hello') แปลงไม่ได้จะได้ NaN"
    },
    {
      question: "Built-in Object ใดที่ 'ไม่มี Constructor' (ห้ามใช้ new) แต่เรียกใช้เมธอดแบบ Static ได้เลย?",
      options: ["Date", "Array", "Math", "Number"],
      answer: 2,
      explanation: "Math ไม่มี Constructor เรียกใช้ผ่าน Math.PI, Math.round(), Math.pow() ได้เลย"
    },
    {
      question: "ใน Array เมธอดใดใช้ 'ลบและคืนค่าตัวสุดท้าย' และเมธอดใดใช้ 'เพิ่มค่าต่อท้าย'?",
      options: ["shift() และ unshift()", "pop() และ push()", "slice() และ splice()", "map() และ filter()"],
      answer: 1,
      explanation: "pop() ลบและคืนค่าตัวสุดท้าย ส่วน push() เพิ่มสมาชิกต่อท้าย Array"
    },
    {
      question: "ผลลัพธ์ของ '1' === 1 และ '1' == 1 คือข้อใด?",
      options: ["true และ true", "false และ true", "true และ false", "false และ false"],
      answer: 1,
      explanation: "=== (Strict) เช็กทั้งค่าและชนิดข้อมูลจึงได้ false ส่วน == แปลงชนิดก่อนเทียบจึงได้ true"
    },
    {
      question: "ตาม Operator Precedence ใน JS เครื่องหมายใดทำงาน 'ก่อน' กันในระดับสูงสุด (รองจากวงเล็บ)?",
      options: ["&& (Logical AND)", "= (Assignment)", "x++ (Postfix increment)", "== (Equality)"],
      answer: 2,
      explanation: "ลำดับความสำคัญ: () → Postfix x++/x-- → ! / unary → ** → * / % → + - → < > → == === → && → || → ="
    },
    {
      question: "โค้ด: myForLoop: for(i=0; i<10; i++){ if(i%3==0) continue myForLoop; console.log(i); } พิมพ์เลขใดบ้าง?",
      options: ["0, 3, 6, 9", "1, 2, 4, 5, 7, 8", "1, 2", "0, 1, 2, 3"],
      answer: 1,
      explanation: "เมื่อ i หาร 3 ลงตัว (0, 3, 6, 9) จะทำ continue ข้ามไปรอบถัดไป จึงพิมพ์เฉพาะ 1, 2, 4, 5, 7, 8"
    }
  ],

  lec6: [
    {
      question: "ข้อใดคือการเขียน Arrow Function ที่คืนค่าผลบวกของ a และ b ได้ถูกต้องและสั้นที่สุด?",
      options: [
        "let sum = (a, b) => a + b;",
        "let sum = (a, b) -> a + b;",
        "let sum = function => (a, b) { a + b };",
        "let sum = (a, b) => { a + b };"
      ],
      answer: 0,
      explanation: "Arrow function แบบบรรทัดเดียว (a, b) => a + b จะ return ให้อัตโนมัติ (ถ้าใส่ปีกกา {} ต้องมี return)"
    },
    {
      question: "ข้อใดไม่ใช่คุณสมบัติของ First-Class Functions ใน JavaScript?",
      options: [
        "เก็บฟังก์ชันไว้ในตัวแปรได้",
        "ส่งฟังก์ชันเป็น Argument ให้ฟังก์ชันอื่นได้",
        "คืนค่าฟังก์ชันออกจากฟังก์ชันอื่นได้",
        "ต้องประกาศชื่อฟังก์ชันเสมอ ห้ามเขียนแบบ Anonymous"
      ],
      answer: 3,
      explanation: "First-Class Functions สามารถเขียนแบบ Anonymous และเก็บในตัวแปร, ส่งเป็น Argument, Return และเก็บใน Array ได้"
    },
    {
      question: "Higher-Order Function เช่น array.map(fn) และ array.filter(fn) มีลักษณะอย่างไร?",
      options: [
        "รับฟังก์ชันอื่นเป็น Argument หรือ Return ฟังก์ชันออกมา",
        "ทำงานได้เฉพาะกับตัวเลขเท่านั้น",
        "ต้องใช้คำสั่ง class เสมอ",
        "รันเฉพาะฝั่ง Server เท่านั้น"
      ],
      answer: 0,
      explanation: "Higher-Order Function คือฟังก์ชันที่รับฟังก์ชันอื่นเป็นพารามิเตอร์ หรือคืนค่าเป็นฟังก์ชัน"
    },
    {
      question: "ในการใช้ setTimeout(greet, 2000); เหตุใดจึงไม่ใส่เครื่องหมายวงเล็บ greet()?",
      options: [
        "เพราะ greet ไม่มีพารามิเตอร์",
        "ถ้าใส่ greet() จะเป็นการเรียกทำงานทันที ไม่ใช่ส่ง Callback Function ให้รอ 2 วินาที",
        "เป็นข้อผิดพลาดทางไวยากรณ์ของ JS",
        "เพื่อให้รันซ้ำทุกๆ 2 วินาที"
      ],
      answer: 1,
      explanation: "การส่ง Callback ต้องส่งอ้างอิงตัวฟังก์ชัน (greet) ไม่ใช่ผลลัพธ์ของการเรียก (greet())"
    },
    {
      question: "หากมีตัวแปร var x = 10; (Global) และในฟังก์ชันมี var x = 20; (Local) เมื่อเรียกใช้ x ในฟังก์ชันจะได้ค่าใด?",
      options: ["10", "20", "undefined", "Error"],
      answer: 1,
      explanation: "ตามกฎ Shadowing เมื่อชื่อซ้ำกัน ตัวแปร Local จะมีความสำคัญเหนือกว่า Global"
    },
    {
      question: "ตัวแปรที่ประกาศด้วย let หรือ const ในบล็อก if (true) { let a = 5; } หากเรียกใช้ a นอกบล็อก if จะเกิดอะไรขึ้น?",
      options: ["ได้ค่า 5", "ได้ค่า undefined", "เกิด ReferenceError: a is not defined", "ได้ค่า null"],
      answer: 2,
      explanation: "let และ const เป็น Block-scoped การเรียกนอกบล็อกที่ประกาศจะเกิด Uncaught ReferenceError"
    },
    {
      question: "Closure ใน JavaScript หมายถึงอะไร?",
      options: [
        "การปิดแท็ก HTML อัตโนมัติ",
        "ฟังก์ชันที่จดจำและเข้าถึงตัวแปรจาก Scope ภายนอกได้แม้ฟังก์ชันแม่จะทำงานจบไปแล้ว",
        "การทำลาย Object เพื่อคืนหน่วยความจำ",
        "การใช้คำสั่ง break เพื่อออกจาก Loop"
      ],
      answer: 1,
      explanation: "Closure คือฟังก์ชันที่รวมเอา reference ของตัวแปรภายนอกไว้ ทำให้เข้าถึงได้แม้ฟังก์ชันแม่ return ไปแล้ว"
    },
    {
      question: "ในคลาสลูกที่สืบทอดด้วย extends ต้องเรียกคำสั่งใดใน constructor ก่อนกำหนดค่า this ของคลาสลูก?",
      options: ["parent()", "this()", "super(...)", "base()"],
      answer: 2,
      explanation: "ใน constructor ของ subclass ต้องเรียก super(...) เพื่อ initialize คุณสมบัติของ superclass ก่อน"
    },
    {
      question: "ข้อใดถูกต้องเกี่ยวกับลำดับการประกาศ Class ใน JavaScript?",
      options: [
        "สามารถ new Object ก่อนแล้วค่อยประกาศ class ด้านล่างได้ (Hoisting)",
        "ต้องประกาศ class ให้เสร็จก่อนจึงจะ new Object หรือ extends ได้",
        "class ไม่สามารถมีเมธอด constructor ได้",
        "Object ที่สร้างจาก class ไม่สามารถเพิ่ม property ใหม่ทีหลังได้"
      ],
      answer: 1,
      explanation: "กฎของ Class ใน JS: ต้องประกาศ class ก่อนสร้าง object หรือสืบทอด subclass"
    },
    {
      question: "หากเข้าถึง Property ที่ยังไม่ได้กำหนดใน Object (เช่น obj.nickName) และเรียกเมธอดที่ยังไม่นิยาม (obj.sayHi()) จะเกิดผลต่างกันอย่างไร?",
      options: [
        "ทั้งคู่คืนค่า undefined",
        "Property คืนค่า undefined ส่วนการเรียกเมธอดที่ไม่มีอยู่จริงจะเกิด Error",
        "ทั้งคู่เกิด Error ทันที",
        "Property เกิด Error ส่วนเมธอดคืนค่า null"
      ],
      answer: 1,
      explanation: "ตามสไลด์ Slide 42: อ่าน property ที่ไม่มีจะได้ undefined แต่เรียก method ที่ไม่มีจะ throw error"
    },
    {
      question: "DOM แบ่งออกเป็น 3 ส่วนหลักตาม W3C คือข้อใด?",
      options: [
        "HTML DOM, CSS DOM, JS DOM",
        "Core DOM, XML DOM, HTML DOM",
        "Client DOM, Server DOM, Cloud DOM",
        "Element DOM, Text DOM, Event DOM"
      ],
      answer: 1,
      explanation: "DOM แบ่งเป็น 3 ส่วนคือ Core DOM, XML DOM และ HTML DOM"
    },
    {
      question: "เมธอดใดคืนค่า 'Element แรกตัวเดียว' ที่ตรงกับ CSS Selector ที่ระบุ?",
      options: [
        "document.getElementsByClassName()",
        "document.querySelectorAll()",
        "document.querySelector()",
        "document.getElementsByTagName()"
      ],
      answer: 2,
      explanation: "document.querySelector() คืน Element แรกที่ตรงกับ Selector ส่วน querySelectorAll() คืน static NodeList ทั้งหมด"
    },
    {
      question: "หากต้องการลบ Element ลูก (colorG) ออกจาก Element แม่ (divColor) ต้องเขียนอย่างไร?",
      options: [
        "colorG.removeChild()",
        "divColor.removeChild(colorG)",
        "document.delete(colorG)",
        "colorG.deleteNode(divColor)"
      ],
      answer: 1,
      explanation: "ต้องเรียก removeChild() จาก Node ตัวแม่โดยส่ง Node ตัวลูกเข้าไป: divColor.removeChild(colorG)"
    },
    {
      question: "Property ใดของ DOM Element ใช้สำหรับอ่านหรือแก้ไขข้อความล้วน (ไม่ตีความเป็น HTML) ภายใน Element และลูกๆ?",
      options: ["innerHTML", "textContent", "outerHTML", "value"],
      answer: 1,
      explanation: "node.textContent อ่าน/เขียนข้อความล้วน ส่วน element.innerHTML อ่าน/เขียนโค้ด HTML"
    },
    {
      question: "การใช้ addEventListener ใน JavaScript เพื่อดักการคลิก ต้องระบุชื่อ Event อย่างไร?",
      options: [
        "el.addEventListener('onclick', fn)",
        "el.addEventListener('click', fn)",
        "el.addEventListener('onClick', fn)",
        "el.addEventListener(click, 'fn()')"
      ],
      answer: 1,
      explanation: "ใน addEventListener ชื่อ event จะไม่มีคำว่า 'on' นำหน้า (ใช้ 'click' ไม่ใช่ 'onclick')"
    }
  ],

  lec9: [
    {
      question: "Node.js ทำงานบน JavaScript Engine ตัวใด?",
      options: ["SpiderMonkey", "JavaScriptCore", "Chrome V8 Engine", "Chakra"],
      answer: 2,
      explanation: "Node.js เป็น Asynchronous JavaScript runtime ที่สร้างบน Chrome V8 Engine"
    },
    {
      question: "ข้อใด 'ไม่มี' ให้ใช้งานในสภาพแวดล้อมของ Node.js?",
      options: ["fs และ http", "path และ url", "DOM, document, window และ Cookies", "console.log และ process"],
      answer: 2,
      explanation: "Node.js รันฝั่ง Server จึงไม่มี DOM, document, window หรือ Browser Cookies"
    },
    {
      question: "สถาปัตยกรรมของ Node.js ทำงานแบบใด?",
      options: [
        "Multi-Thread Blocking I/O",
        "Single-Thread Event Loop (Non-blocking I/O)",
        "Single-Thread Synchronous Blocking เท่านั้น",
        "Compile เป็นภาษา C ก่อนรันทุกครั้ง"
      ],
      answer: 1,
      explanation: "Node.js ใช้ Single-Thread Event Loop แบบ Non-blocking I/O ทำให้รองรับ Request พร้อมกันได้มาก"
    },
    {
      question: "งานประเภทใดที่ 'ไม่เหมาะ' กับ Node.js?",
      options: [
        "JSON API-based applications",
        "Data / I/O intensive applications",
        "Real-time chat applications",
        "Computation-intensive (งานคำนวณ CPU หนักๆ)"
      ],
      answer: 3,
      explanation: "Node.js ไม่เหมาะกับ Computation-intensive เพราะจะไปบล็อก Single Thread หลัก"
    },
    {
      question: "Global Object ใดใน Node.js ที่คืนค่า Path เต็มของไฟล์ปัจจุบัน (รวมชื่อไฟล์ด้วย)?",
      options: ["__dirname", "__filename", "process.path", "module.path"],
      answer: 1,
      explanation: "__filename คืน Path เต็มรวมชื่อไฟล์ ส่วน __dirname คืน Path ของโฟลเดอร์ปัจจุบัน"
    },
    {
      question: "ใน Custom Module หากต้องการ Export ฟังก์ชัน sayHello ให้ไฟล์อื่นเรียกใช้ในชื่อ sayHi ต้องเขียนอย่างไร?",
      options: [
        "export sayHi = sayHello;",
        "module.exports.sayHi = sayHello;",
        "require.exports.sayHi = sayHello;",
        "global.sayHi = sayHello;"
      ],
      answer: 1,
      explanation: "ใช้ module.exports.sayHi = sayHello; และไฟล์อื่นดึงไปใช้ด้วย require('./filename')"
    },
    {
      question: "เหตุใดจึงควรใช้ path.join(__dirname, 'test.js') แทนการต่อ String ด้วย '/' หรือ '\\' เอง?",
      options: [
        "เพื่อให้ไฟล์รันเร็วขึ้น",
        "เพื่อจัดการความแตกต่างของตัวคั่น Path ระหว่าง OS (Windows ใช้ \\ แต่ Mac/Linux ใช้ /)",
        "เพราะ Node.js ห้ามใช้เครื่องหมาย + กับ String",
        "เพื่อบีบอัด Path ให้สั้นลง"
      ],
      answer: 1,
      explanation: "path module จัดการความแตกต่างของ Path separator ในแต่ละระบบปฏิบัติการให้อัตโนมัติ"
    },
    {
      question: "เมธอด path.parse(fullPath) คืนค่า Object ที่มี Property ใดต่อไปนี้?",
      options: ["protocol, host, port", "root, dir, base, ext, name", "size, created, modified", "folder, file, type"],
      answer: 1,
      explanation: "path.parse() แยก path เป็น { root, dir, base, ext, name } โดย base คือชื่อไฟล์+นามสกุล และ name คือชื่อไฟล์อย่างเดียว"
    },
    {
      question: "จาก const u = new URL('https://www.covid19.com:8080/p/a/t/h?country=TH&time=now'); คำสั่ง u.searchParams.get('time') จะได้ค่าใด?",
      options: ["?country=TH&time=now", "now", "TH", "/p/a/t/h"],
      answer: 1,
      explanation: "u.searchParams.get('time') ดึงค่าของ query parameter ชื่อ time ซึ่งก็คือ 'now'"
    },
    {
      question: "ในโมดูล fs เมธอดใดใช้สำหรับ 'ลบไฟล์' แบบ Asynchronous?",
      options: ["fs.delete()", "fs.remove()", "fs.unlink()", "fs.rmfile()"],
      answer: 2,
      explanation: "fs.unlink() / fs.unlinkSync() ใช้สำหรับลบไฟล์ใน Node.js"
    },
    {
      question: "หากเรียก fs.readFile() แบบ Asynchronous 3 ไฟล์ติดกัน ผลลัพธ์จะเป็นอย่างไร?",
      options: [
        "เสร็จตามลำดับไฟล์ที่ 1, 2, 3 เสมอ",
        "ลำดับการแสดงผลไม่แน่นอน (Non-deterministic) ขึ้นกับไฟล์ใดอ่านเสร็จก่อน",
        "ไฟล์ที่ 2 และ 3 จะไม่ถูกอ่าน",
        "เกิด Error เพราะอ่านพร้อมกันไม่ได้"
      ],
      answer: 1,
      explanation: "Asynchronous readFile ทำงานแบบ non-blocking จึงอาจเสร็จไม่เรียงตามลำดับที่เรียก"
    },
    {
      question: "ปัญหา 'Callback Hell' (โค้ดซ้อนกันเป็นขั้นบันได) เกิดจากอะไร และแก้อย่างไร?",
      options: [
        "เกิดจากการใช้ for loop, แก้ด้วย switch",
        "เกิดจากการซ้อน Callback หลายชั้นเพื่อบังคับลำดับการทำงาน, แก้ด้วย Promise หรือ Async/Await",
        "เกิดจากการใช้ fs.readFileSync(), แก้ด้วย fs.readFile()",
        "เกิดจากพอร์ตชนกัน, แก้ด้วยเปลี่ยนพอร์ต"
      ],
      answer: 1,
      explanation: "Nested callbacks ทำให้เกิด Callback Hell ซึ่งแก้ไขให้สะอาดขึ้นได้ด้วย Promise หรือ Async/Await"
    },
    {
      question: "ในการสร้าง HTTP Server ด้วยโมดูล http ของ Node.js ต้องใช้เมธอดใด?",
      options: ["http.newServer()", "http.createServer((req, res) => ...)", "http.listenServer()", "http.open()"],
      answer: 1,
      explanation: "ใช้ http.createServer((req, res) => { ... }) แล้วตามด้วย .listen(port)"
    },
    {
      question: "เมื่อเปิด http://localhost:8081 ใน Browser เซิร์ฟเวอร์ Node.js มักได้รับ Request กี่ครั้งและเป็น URL ใดบ้าง?",
      options: [
        "1 ครั้งคือ /",
        "2 ครั้งคือ / และ /favicon.ico",
        "2 ครั้งคือ /index.html และ /style.css",
        "3 ครั้งคือ /, /home และ /api"
      ],
      answer: 1,
      explanation: "Browser จะร้องขอ / และขอไอคอนเว็บ /favicon.ico มาด้วยเสมอ"
    },
    {
      question: "ใน raw Node.js HTTP Server หาก URL ไม่ตรงกับ Route ใดเลย ควรตั้งค่า res.statusCode เป็นเลขใด?",
      options: ["200", "301", "404", "500"],
      answer: 2,
      explanation: "404 คือ Not Found (ไม่พบ Path ที่ร้องขอ)"
    }
  ],

  lec10: [
    {
      question: "Express Framework มีหน้าที่หลักช่วยเรื่องใดบ้างใน Node.js?",
      options: [
        "จัดการ Routing, สร้าง APIs และทำงานร่วมกับ Template Engines (เช่น Pug, EJS)",
        "สร้าง Virtual DOM ในฝั่ง Browser",
        "แทนที่ฐานข้อมูล MySQL",
        "คอมไพล์ภาษา CSS เป็น Bootstrap"
      ],
      answer: 0,
      explanation: "Express เป็น Web Framework สำหรับ Node.js ที่ช่วยทำ Routing, APIs และต่อ Template Engines (Pug, EJS)"
    },
    {
      question: "คำสั่งใดใช้เริ่มต้นสร้างไฟล์ package.json แบบถามทีละขั้นตอน?",
      options: ["npm start", "npm init", "npm install express", "node init"],
      answer: 1,
      explanation: "npm init ใช้สร้าง package.json (หรือ npm init -y เพื่อใช้ค่าเริ่มต้นทั้งหมด)"
    },
    {
      question: "แพ็กเกจ nodemon มีประโยชน์อย่างไรระหว่างพัฒนา?",
      options: [
        "ช่วยเข้ารหัส Password",
        "ตรวจจับการแก้ไขไฟล์ (.js, .mjs, .json) แล้วรีสตาร์ท Server ให้อัตโนมัติ",
        "ใช้ส่งไฟล์ HTML ไปให้ Browser",
        "ใช้ทดสอบ API แทน Postman"
      ],
      answer: 1,
      explanation: "nodemon เฝ้าดูการเปลี่ยนแปลงของไฟล์และรีสตาร์ท Node server อัตโนมัติ (พิมพ์ rs เพื่อรีสตาร์ทเองได้)"
    },
    {
      question: "Middleware ใน Express คืออะไร?",
      options: [
        "ฟังก์ชันที่เข้าถึง Object req, res และ next ในวงจร Request-Response",
        "ฐานข้อมูลชั่วคราวใน Browser",
        "ไฟล์ HTML ที่มีตัวแปร",
        "คำสั่งปิด Server"
      ],
      answer: 0,
      explanation: "Middleware คือฟังก์ชันที่มีสิทธิ์เข้าถึง req, res (และ next) เพื่อประมวลผลระหว่างทาง"
    },
    {
      question: "หากต้องการส่งไฟล์ HTML กลับไปให้ผู้ใช้ใน Express Router ควรใช้คำสั่งใด?",
      options: ["res.renderFile()", "res.sendFile(path.join(...))", "res.writeHTML()", "res.getFile()"],
      answer: 1,
      explanation: "ใช้ res.sendFile() ร่วมกับ path.join(__dirname, ...) เพื่อส่งไฟล์ HTML"
    },
    {
      question: "ตัวจัดการ Error 404 (router.use((req, res, next) => res.status(404).send(...))) ควรวางไว้ตำแหน่งใดของไฟล์?",
      options: [
        "บนสุดก่อน Route อื่นทั้งหมด",
        "ล่างสุด 'หลัง' Route ที่ถูกต้องทั้งหมด",
        "ไว้ในไฟล์ HTML",
        "วางตรงไหนก็ได้มีค่าเท่ากัน"
      ],
      answer: 1,
      explanation: "Express ตรวจ Route จากบนลงล่าง ถ้าวาง 404 ไว้บนสุดจะดักทุก Request จน Route อื่นไม่ทำงาน"
    },
    {
      question: "ถ้าตั้งค่า app.use('/', express.static(path.join(__dirname, 'public'))); แล้วมีไฟล์อยู่ที่ public/images/pic.png ใน HTML ต้องอ้างอิง src อย่างไร?",
      options: [
        "src='../public/images/pic.png'",
        "src='/public/images/pic.png'",
        "src='/images/pic.png'",
        "src='__dirname/images/pic.png'"
      ],
      answer: 2,
      explanation: "express.static จะนำโฟลเดอร์ public เป็น Root ดังนั้นเวลาเรียกใน HTML ต้องตัดคำว่า public ออกเหลือ /images/pic.png"
    },
    {
      question: "หากตั้งค่า app.use('/product', router1); และใน router1 มี router1.get('/add', ...); URL เต็มที่เรียกใช้งานคือข้อใด?",
      options: [
        "http://localhost:3030/add",
        "http://localhost:3030/product/add",
        "http://localhost:3030/router1/add",
        "http://localhost:3030/add/product"
      ],
      answer: 1,
      explanation: "Modular route จะนำ prefix (/product) มาต่อกับ path ใน router (/add) กลายเป็น /product/add"
    },
    {
      question: "ในการรับข้อมูลจาก Form ใน Express Attribute ใดของแท็ก <input> ที่ถูกใช้เป็น Key สำหรับดึงค่า?",
      options: ["id", "class", "name", "placeholder"],
      answer: 2,
      explanation: "Attribute name (เช่น name='fname') จะเป็น Key ใน req.query หรือ req.body"
    },
    {
      question: "เมื่อ HTML Form ส่งข้อมูลด้วย method='GET' ไปยัง /form-get ค่าจะถูกอ่านใน Express ผ่านตัวแปรใด?",
      options: ["req.body", "req.query", "req.params", "req.cookies"],
      answer: 1,
      explanation: "GET ส่งข้อมูลผ่าน Query String บน URL จึงอ่านด้วย req.query (เช่น req.query.fname)"
    },
    {
      question: "เมื่อ HTML Form ส่งข้อมูลด้วย method='POST' ค่าจะถูกอ่านใน Express ผ่านตัวแปรใด?",
      options: ["req.query", "req.body", "req.url", "req.headers"],
      answer: 1,
      explanation: "POST ส่งข้อมูลใน HTTP Message Body จึงอ่านด้วย req.body (เช่น req.body.fname)"
    },
    {
      question: "Middleware คู่ใดที่จำเป็นต้องเปิดใช้งานใน Express (4.16+) เพื่อให้อ่าน req.body จาก Form POST ได้?",
      options: [
        "express.static() และ express.Router()",
        "express.json() และ express.urlencoded({ extended: true })",
        "cookieParser() และ cors()",
        "dotenv.config() และ mysql.createConnection()"
      ],
      answer: 1,
      explanation: "ต้องใส่ router.use(express.json()) และ router.use(express.urlencoded({ extended: true })) เพื่อ parse ข้อมูล POST"
    },
    {
      question: "หาก Form ใช้ method='POST' แต่ฝั่ง Express เขียน route ด้วย router.get('/form-post', ...) จะเกิดอะไรขึ้น?",
      options: [
        "ทำงานได้ปกติ",
        "ไม่ตรงกับ Route และจะตกลงไปที่ 404 Invalid Path",
        "Express แปลง POST เป็น GET ให้อัตโนมัติ",
        "ข้อมูลหายแต่หน้าเว็บโหลดได้"
      ],
      answer: 1,
      explanation: "HTTP method ใน HTML form ต้องตรงกับเมธอดของ route ใน Express (POST ต้องคู่กับ router.post)"
    },
    {
      question: "Template Engine เช่น Pug หรือ EJS ทำงานอย่างไร?",
      options: [
        "รันเฉพาะใน Browser แทน JavaScript",
        "แทนที่ตัวแปรในไฟล์ Template ด้วยค่าจริงตอน Runtime แล้วแปลงเป็น HTML ส่งให้ Client",
        "ใช้จัดการสิทธิ์ผู้ใช้งาน MySQL",
        "ใช้บีบอัดรูปภาพ"
      ],
      answer: 1,
      explanation: "Template Engine แทนที่ตัวแปรใน Template ตอน Runtime แล้วแปลงเป็น HTML ส่งกลับให้ Client"
    },
    {
      question: "เหตุใดเมื่อทำ Client-side Validation ด้วย HTML5/JS แล้ว จึงยังต้องทำ Server-side Validation เพิ่มด้วย?",
      options: [
        "เพราะ Client-side Validation ไม่ทำงานบน Chrome",
        "เพื่อความปลอดภัยและความถูกต้องของข้อมูลก่อนบันทึกลง Database (ผู้ใช้สามารถข้ามฝั่ง Client ได้)",
        "เพราะ Express บังคับให้มีเสมอไม่งั้นรันไม่ได้",
        "เพื่อทำให้ URL สั้นลง"
      ],
      answer: 1,
      explanation: "สไลด์ระบุว่าต้องทำ extra server-side validation เพิ่มเติมเสมอเพื่อความปลอดภัยก่อนบันทึกลงฐานข้อมูล"
    }
  ],
  lec11: [
    {
      question: "ไฟล์ .env ที่ใช้เก็บ Environment Variables ควรสร้างไว้ที่ตำแหน่งใดของโปรเจกต์ Node.js?",
      options: ["ในโฟลเดอร์ node_modules/", "ในโฟลเดอร์ Root (บนสุด) ของโปรเจกต์", "ในโฟลเดอร์ public/", "ในโฟลเดอร์ html/"],
      answer: 1,
      explanation: "ไฟล์ .env ต้องสร้างไว้ที่ Root directory ของโปรเจกต์เพื่อให้ dotenv.config() โหลดได้ทันที"
    },
    {
      question: "หลังจากเรียก dotenv.config(); แล้ว หากต้องการอ่านค่า PORT จากไฟล์ .env ต้องใช้คำสั่งใด?",
      options: ["dotenv.get('PORT')", "process.env.PORT", "req.env.PORT", "global.PORT"],
      answer: 1,
      explanation: "dotenv จะโหลดค่าจาก .env เข้าไปไว้ใน process.env เช่น process.env.PORT"
    },
    {
      question: "เหตุผลหลักที่ต้องใช้ Environment Variables แทนการ Hardcode ค่าไว้ในโค้ดคืออะไร?",
      options: [
        "ทำให้โค้ดทำงานเร็วขึ้น 2 เท่า",
        "ช่วยให้ย้ายโค้ดไปรันบนเครื่องหรือ Cloud ต่างๆ ได้โดยไม่ต้องแก้ Source Code",
        "บังคับโดย Express 5 เท่านั้น",
        "ช่วยลดขนาดไฟล์ HTML"
      ],
      answer: 1,
      explanation: "Environment Variables แยกค่าตั้งค่า (เช่น Port, DB, API Key) ออกจากโค้ด ทำให้ portable และ maintainable"
    },
    {
      question: "คำสั่ง npm install (ไม่มีชื่อแพ็กเกจต่อท้าย) ใช้ทำอะไร?",
      options: [
        "ลบ node_modules ทั้งหมด",
        "ติดตั้ง Dependencies ทั้งหมดที่ระบุไว้ใน package.json (เช่น หลัง clone โปรเจกต์มา)",
        "สร้างไฟล์ package.json ใหม่",
        "อัปเดต Node.js เป็นเวอร์ชันล่าสุด"
      ],
      answer: 1,
      explanation: "npm install จะอ่าน dependencies ใน package.json แล้วติดตั้งทั้งหมดให้พร้อมใช้งาน"
    },
    {
      question: "เหตุใดเว็บจึงต้องมี Cookies หรือ Sessions?",
      options: [
        "เพราะ HTTP เป็นโปรโตคอลแบบ Stateless (ไม่จำสถานะระหว่าง Request)",
        "เพราะ Browser ไม่รองรับ JavaScript",
        "เพราะ MySQL ไม่สามารถเก็บข้อมูลผู้ใช้ได้",
        "เพื่อทำให้รูปภาพโหลดเร็วขึ้น"
      ],
      answer: 0,
      explanation: "HTTP เป็น Stateless จึงต้องใช้ Cookies หรือ Sessions เพื่อจำสถานะผู้ใช้ข้าม Request"
    },
    {
      question: "ข้อแตกต่างหลักระหว่าง Cookies กับ Session คือข้อใด?",
      options: [
        "Cookies เก็บฝั่ง Server, Session เก็บฝั่ง Client",
        "Cookies เก็บฝั่ง Client (Browser), Session เก็บฝั่ง Server (ปลอดภัยจาก Client)",
        "Cookies ใช้กับ POST เท่านั้น, Session ใช้กับ GET เท่านั้น",
        "Session หมดอายุทุก 1 วินาที"
      ],
      answer: 1,
      explanation: "Cookies เก็บที่ Browser ของ Client ส่วน Session เก็บที่ฝั่ง Server เพื่อความปลอดภัย"
    },
    {
      question: "ในการสร้าง Cookie ด้วย res.cookie(name, val, { maxAge: 360000 }) ตัวเลข 360000 มีหน่วยเป็นอะไร?",
      options: ["วินาที (Seconds)", "นาที (Minutes)", "มิลลิวินาที (Milliseconds)", "ชั่วโมง (Hours)"],
      answer: 2,
      explanation: "maxAge มีหน่วยเป็นมิลลิวินาที (360000 ms = 6 นาที)"
    },
    {
      question: "คำสั่งใดใช้สำหรับลบ Cookie ชื่อ 'tokenID' ใน Express (cookie-parser)?",
      options: ["req.deleteCookie('tokenID')", "res.clearCookie('tokenID')", "res.removeCookie('tokenID')", "cookie.destroy('tokenID')"],
      answer: 1,
      explanation: "ใช้ res.clearCookie('tokenID') เพื่อสั่งให้ Browser ลบ Cookie นั้นออก"
    },
    {
      question: "ข้อใดกล่าวถูกต้องเกี่ยวกับ MemoryStore ที่เป็นค่าเริ่มต้นของ express-session?",
      options: [
        "ออกแบบมาเพื่อรองรับผู้ใช้หลักล้านใน Production",
        "ไม่เหมาะกับ Production (สร้างมาเพื่อ Debug/Development เท่านั้น)",
        "บันทึกลงฐานข้อมูล MySQL ให้อัตโนมัติ",
        "เก็บข้อมูลไว้ในเครื่องผู้ใช้"
      ],
      answer: 1,
      explanation: "MemoryStore ไม่ได้ออกแบบมาสำหรับ Production (รั่วไหล/ไม่แชร์ข้าม process) ใช้สำหรับ Dev/Debug เท่านั้น"
    },
    {
      question: "ในการตั้งค่า express-session ตัวเลือก resave: false หมายถึงอะไร?",
      options: [
        "ห้ามบันทึก Session ลงหน่วยความจำเด็ดขาด",
        "บันทึก Session เฉพาะเมื่อมีการแก้ไขข้อมูลใน Session เท่านั้น",
        "สร้าง Session ใหม่ทุกครั้งที่กด Refresh",
        "ลบ Session ทันทีหลังจบ Request"
      ],
      answer: 1,
      explanation: "resave: false หมายถึงจะบันทึก session กลับเข้า store เฉพาะเมื่อ session ถูกแก้ไขระหว่าง request"
    },
    {
      question: "ตัวเลือก secret ใน express-session มีหน้าที่อะไร?",
      options: [
        "รหัสผ่านสำหรับเข้า MySQL",
        "ข้อความลับที่ใช้เซ็น (Sign) Session ID เพื่อป้องกันการปลอมแปลง",
        "ชื่อตารางในฐานข้อมูล",
        "Port ของ Server"
      ],
      answer: 1,
      explanation: "secret ใช้เซ็นกำกับ Session ID cookie เพื่อความปลอดภัย"
    },
    {
      question: "ใน MySQL Workbench เมนูใดที่ใช้สร้าง User Account และกำหนดสิทธิ์การเข้าถึง Database?",
      options: [
        "File → New Model",
        "Server → Users and Privileges → Add Account",
        "Edit → Preferences",
        "Database → Reverse Engineer"
      ],
      answer: 1,
      explanation: "สร้าง User และตั้ง Schema Privileges ได้ที่ Server → Users and Privileges"
    },
    {
      question: "แพ็กเกจใดที่ใช้เชื่อมต่อ Node.js กับฐานข้อมูล MySQL ในสไลด์ (รองรับ Promise และ async/await)?",
      options: ["mongoose", "mysql2", "pg", "sqlite3"],
      answer: 1,
      explanation: "ใช้ npm install mysql2 เพื่อเชื่อมต่อ MySQL จาก Node.js"
    },
    {
      question: "เมื่อรันคำสั่ง SQL INSERT, UPDATE หรือ DELETE ด้วย mysql2 Property ใดของ results ที่บอกจำนวนแถวที่ถูกเปลี่ยนแปลง?",
      options: ["results.length", "results.affectedRows", "results.rowCount", "results.total"],
      answer: 1,
      explanation: "สำหรับ INSERT/UPDATE/DELETE ใช้ results.affectedRows ดูจำนวนแถวที่ได้รับผลกระทบ (ส่วน SELECT ได้ Array)"
    },
    {
      question: "หลังจากทำ INSERT ข้อมูลสำเร็จใน Route หากต้องการให้ Browser เปลี่ยนหน้าไปยัง /cis-course ทันที ใช้คำสั่งใด?",
      options: ["res.send('/cis-course')", "res.redirect('/cis-course')", "res.forward('/cis-course')", "res.go('/cis-course')"],
      answer: 1,
      explanation: "res.redirect('/cis-course') สั่งให้ Client เปลี่ยนเส้นทางไปยัง URL ใหม่"
    }
  ],

  lec12: [
    {
      question: "สถาปัตยกรรม 3-Tier แบ่งระบบออกเป็น 3 ชั้นใด?",
      options: [
        "HTML, CSS, JavaScript",
        "Front-end (Presentation/GUI), Middleware (Application Logic), Back-end (Database)",
        "Client, Router, Firewall",
        "Header, Payload, Signature"
      ],
      answer: 1,
      explanation: "3-Tier แยก Front-end (UI), Middleware (Business Logic) และ Back-end (Resource/DB) ออกจากกัน"
    },
    {
      question: "ส่วนประกอบ 3 ส่วนของ HTTP Request คือข้อใด?",
      options: [
        "Status Line, Headers, Body",
        "Request Line, Request Headers, Request Body",
        "URL, Port, DNS",
        "HTML, XML, JSON"
      ],
      answer: 1,
      explanation: "HTTP Request ประกอบด้วย Request Line (เช่น GET / HTTP/1.1), Request Headers และ Request Body"
    },
    {
      question: "HTTP Header ใดที่ Client ใช้บอกว่า 'ต้องการรับข้อมูลรูปแบบใดกลับมา' (เช่น application/json)?",
      options: ["Content-Type", "Accept", "Authorization", "Host"],
      answer: 1,
      explanation: "Accept บอกสื่อ/รูปแบบที่ Client ต้องการรับ ส่วน Content-Type บอกรูปแบบของข้อมูลที่ส่งไปใน Body"
    },
    {
      question: "ข้อแตกต่างระหว่าง HTML และ XML คือข้อใด?",
      options: [
        "HTML ใช้แลกเปลี่ยนข้อมูลข้ามระบบ, XML ใช้แสดงผลบน Browser",
        "HTML มี Tag ตายตัวเน้นการแสดงผล, XML ไม่มี Tag ตายตัวเน้นระบุโครงสร้างและความหมายของข้อมูล",
        "XML ไม่รองรับ Tree Structure",
        "HTML ต้องมี XML Schema เสมอ"
      ],
      answer: 1,
      explanation: "HTML มี predefined tags เพื่อแสดงผลให้คนอ่าน ส่วน XML กำหนด tag เองเพื่อแลกเปลี่ยนข้อมูลระหว่างเครื่อง"
    },
    {
      question: "ข้อใดเปรียบเทียบความจุและการส่งข้อมูลของ Cookies กับ localStorage ได้ถูกต้อง?",
      options: [
        "Cookies จุ ~4KB และส่งไปกับทุก HTTP Request ในโดเมนเดิม, localStorage จุ ~5MB และไม่ส่งไป Server อัตโนมัติ",
        "localStorage จุ ~4KB, Cookies จุ ~5MB",
        "localStorage อ่านได้จากฝั่ง Server ผ่าน HTTP Header",
        "Cookies อยู่ถาวรจนกว่าจะลบ แต่ localStorage หายเมื่อปิด Tab"
      ],
      answer: 0,
      explanation: "Cookies (~4KB) ส่งไปกับทุก Request และอ่านได้ทั้ง Client/Server ส่วน localStorage (~5MB) อยู่ฝั่ง Client เท่านั้น"
    },
    {
      question: "ข้อมูลใน sessionStorage จะหายไปเมื่อใด?",
      options: [
        "เมื่อกด Refresh หน้าเว็บ",
        "เมื่อปิด Browser Tab นั้น",
        "ภายใน 5 นาทีอัตโนมัติ",
        "เมื่อเปลี่ยน Route ในแอปเดียวกัน"
      ],
      answer: 1,
      explanation: "sessionStorage ยังคงอยู่เมื่อ Refresh แต่จะถูกลบทิ้งทันทีเมื่อปิด Tab นั้น"
    },
    {
      question: "คำสั่งใดใช้แปลง JavaScript Object เป็น JSON String (Serialization) และแปลงกลับ (Deserialization)?",
      options: [
        "JSON.toString() และ JSON.toObject()",
        "JSON.stringify() และ JSON.parse()",
        "JSON.encode() และ JSON.decode()",
        "JSON.pack() และ JSON.unpack()"
      ],
      answer: 1,
      explanation: "JSON.stringify(obj) แปลง Object → String และ JSON.parse(str) แปลง String → Object"
    },
    {
      question: "ข้อใดเป็นจริงเกี่ยวกับ JSON เมื่อเทียบกับ JavaScript Object Literal?",
      options: [
        "JSON สามารถเก็บ Function/Method ข้างในได้",
        "ชื่อ Property ใน JSON ไม่ต้องใส่เครื่องหมายคำพูดก็ได้",
        "JSON เป็น String, ไม่รองรับ Method และชื่อ Property ต้องใส่ Double Quotes (\"...\") เสมอ",
        "JSON รองรับเฉพาะ String และ Number เท่านั้น"
      ],
      answer: 2,
      explanation: "JSON เป็นข้อความ (String) ไม่มีเมธอด และ Key ต้องครอบด้วย Double Quotes เสมอ (มี 6 ชนิดข้อมูล)"
    },
    {
      question: "ความสัมพันธ์ระหว่าง Web Services กับ API ข้อใดถูกต้อง?",
      options: [
        "API ทุกตัวเป็น Web Service",
        "Web Service ทุกตัวเป็น API แต่ไม่ใช่ทุก API ที่เป็น Web Service (Web Service ต้องใช้ Network เสมอ)",
        "API และ Web Service เป็นคนละเรื่องกันโดยสิ้นเชิง",
        "Web Service ไม่จำเป็นต้องใช้เครือข่าย"
      ],
      answer: 1,
      explanation: "All Web Services are APIs, but NOT all APIs are Web Services เพราะ Web Service ต้องสื่อสารผ่าน Network"
    },
    {
      question: "ข้อใด 'ไม่ใช่' 1 ใน 6 ข้อจำกัด (Constraints) ของ REST Architecture?",
      options: ["Stateless", "Cacheable", "Uniform Interface", "Stateful Session Storage on Server"],
      answer: 3,
      explanation: "6 ข้อจำกัดของ REST คือ Client/Server, Stateless, Cacheable, Uniform Interface, Layered System และ Code-On-Demand (Optional)"
    },
    {
      question: "หลักการ HATEOAS ใน Uniform Interface ของ REST หมายถึงอะไร?",
      options: [
        "การเข้ารหัส Token ด้วย SHA256",
        "การใส่ Hypermedia/Links ใน Response เพื่อให้ Client นำทางไปยัง API ถัดไปได้",
        "การใช้คำกริยาในการตั้งชื่อ URL",
        "การบีบอัดข้อมูล XML"
      ],
      answer: 1,
      explanation: "HATEOAS (Hypermedia as the Engine of Application State) คือการมีลิงก์ในผลลัพธ์เพื่อนำทาง API"
    },
    {
      question: "ใน RESTful Web Service ข้อแตกต่างระหว่าง POST และ PUT คือข้อใด?",
      options: [
        "POST เป็น Idempotent ส่วน PUT ไม่เป็น",
        "ใช้ POST เมื่อ Server กำหนด URI ใหม่ให้, ใช้ PUT เมื่อ Client เป็นคนกำหนด URI เอง (และ PUT เป็น Idempotent)",
        "POST ใช้แก้ไขบางส่วน ส่วน PUT ใช้ลบ",
        "PUT ใช้ดึงข้อมูล ส่วน POST ใช้สร้าง"
      ],
      answer: 1,
      explanation: "POST (Not Idempotent) ให้ Server กำหนด URI ใหม่ ส่วน PUT (Idempotent) Client เป็นคนกำหนด URI"
    },
    {
      question: "ใน XMLHttpRequest (XHR) ค่า readyState = 4 หมายถึงสถานะใด?",
      options: ["UNSENT", "OPENED", "HEADERS_RECEIVED", "DONE (Request เสร็จสมบูรณ์)"],
      answer: 3,
      explanation: "readyState: 0=UNSENT, 1=OPENED, 2=HEADERS_RECEIVED, 3=LOADING, 4=DONE"
    },
    {
      question: "ในการใช้ fetch(url) ของ JavaScript เหตุใดจึงต้องมี .then() สองขั้นตอน?",
      options: [
        "ขั้นแรกได้ Response Headers (เช็ก res.ok/status), ขั้นที่สองอ่านและแปลง Body (เช่น res.json())",
        "ขั้นแรกเชื่อมต่อ DNS, ขั้นที่สองปิด Socket",
        "เพื่อเรียก API ซ้ำ 2 รอบกันพลาด",
        "fetch ไม่สามารถคืนค่า JSON ได้ในขั้นตอนเดียว"
      ],
      answer: 0,
      explanation: "fetch ทำงาน 2 ระยะ: ระยะแรกคืน Response object ทันทีที่ได้รับ Headers, ระยะสองอ่าน Body ด้วย .json()/.text() ซึ่งเป็น Promise อีกตัว"
    },
    {
      question: "Property response.ok ใน Fetch API จะเป็น true เมื่อ HTTP Status Code อยู่ในช่วงใด?",
      options: ["100–199", "200–299", "300–399", "200 และ 404"],
      answer: 1,
      explanation: "response.ok เป็น true เมื่อ status อยู่ในช่วง 200–299 (Success)"
    }
  ],

  lec13: [
    {
      question: "ตามตาราง CRUD Mapping ใน RESTful WS คำสั่ง SQL: INSERT, SELECT, UPDATE, DELETE ตรงกับ HTTP Method ใดตามลำดับ?",
      options: [
        "GET, POST, PUT, DELETE",
        "POST, GET, PUT, DELETE",
        "PUT, GET, PATCH, POST",
        "POST, SELECT, UPDATE, DELETE"
      ],
      answer: 1,
      explanation: "Create=POST (INSERT), Read=GET (SELECT), Update=PUT (UPDATE), Delete=DELETE (DELETE)"
    },
    {
      question: "ใน Express Route: router.get('/student/:id', ...) ค่า :id จาก URL จะถูกอ่านผ่านตัวแปรใด?",
      options: ["req.query.id", "req.body.id", "req.params.id", "req.headers.id"],
      answer: 2,
      explanation: "Route parameters (เช่น :id) อ่านค่าได้จาก req.params.id"
    },
    {
      question: "การใช้ Parameterized Query ใน mysql2 เช่น dbConn.query('SELECT * FROM student WHERE STU_ID = ?', [id], cb) มีประโยชน์อย่างไร?",
      options: [
        "ช่วยให้ใส่ค่าพารามิเตอร์ได้อย่างปลอดภัยและลดความเสี่ยง SQL Injection",
        "ทำให้ไม่ต้องเปิดการเชื่อมต่อ Database",
        "แปลงผลลัพธ์เป็น XML อัตโนมัติ",
        "ใช้ได้เฉพาะกับคำสั่ง DELETE"
      ],
      answer: 0,
      explanation: "การใช้ ? placeholder แยกคำสั่ง SQL ออกจากข้อมูลผู้ใช้ ช่วยป้องกัน SQL Injection"
    },
    {
      question: "เมื่อไหร่ที่ Browser จะบล็อก Request ด้วย Same-Origin Policy (ต้องแก้ด้วย CORS)?",
      options: [
        "เมื่อส่ง Request ไปยัง Path เดิมแต่เปลี่ยน Query String",
        "เมื่อ Domain, Subdomain, Port หรือ Protocol อย่างใดอย่างหนึ่ง 'ต่างจาก' หน้าเว็บต้นทาง",
        "เมื่อใช้ HTTP Method เป็น GET",
        "เมื่อใช้ร่วมกับฐานข้อมูล MySQL"
      ],
      answer: 1,
      explanation: "Cross-Origin เกิดขึ้นเมื่อต่าง Domain, Subdomain, Port หรือ Protocol อย่างใดอย่างหนึ่ง"
    },
    {
      question: "คำสั่งใดใน Express ที่เปิดอนุญาต CORS ให้ 'ทุก Origin และทุก Route' เรียกใช้งานได้?",
      options: ["app.use(cors());", "app.enable('cors');", "router.cors(true);", "res.allowAllCors();"],
      answer: 0,
      explanation: "app.use(cors()); เปิดให้ทุก Route และทุก Origin เข้าถึงได้ (หรือส่ง corsOptions เพื่อกำหนด whitelist)"
    },
    {
      question: "หากไม่ติดตั้งแพ็กเกจ cors ต้องตั้งค่า HTTP Response Header ใดเองเพื่ออนุญาต Origin http://localhost:3200?",
      options: [
        "Access-Control-Allow-Origin: http://localhost:3200",
        "Authorization: Bearer http://localhost:3200",
        "Content-Type: cors/allow",
        "Allow-Cross-Domain: true"
      ],
      answer: 0,
      explanation: "ใช้ res.header('Access-Control-Allow-Origin', 'http://localhost:3200') และ Access-Control-Allow-Methods"
    },
    {
      question: "ในระบบ Token-Based Authentication Client ต้องส่ง JWT Token แนบไปกับ HTTP Header ใด?",
      options: [
        "Cookie: token=...",
        "Authorization: Bearer <token>",
        "X-JWT-Token: <token>",
        "Accept: Bearer <token>"
      ],
      answer: 1,
      explanation: "มาตรฐานการส่ง Token คือใส่ใน Header ชื่อ Authorization: Bearer <token>"
    },
    {
      question: "โครงสร้างของ JWT (xxxxx.yyyyy.zzzzz) ประกอบด้วย 3 ส่วนใด?",
      options: [
        "Header, Payload, Signature",
        "Username, Password, Salt",
        "Method, Path, Body",
        "Key, Value, Expiration"
      ],
      answer: 0,
      explanation: "JWT แบ่งเป็น 3 ส่วนคั่นด้วยจุด: Header . Payload . Signature"
    },
    {
      question: "Claims ในส่วน Payload ของ JWT เช่น iss, exp, sub, aud, iat จัดเป็น Claims ประเภทใด?",
      options: ["Private claims", "Public claims", "Registered claims", "Encrypted claims"],
      answer: 2,
      explanation: "iss (issuer), exp (expiration), sub (subject), aud (audience), iat (issued at) เป็น Registered claims มาตรฐาน"
    },
    {
      question: "ฟังก์ชันใดของแพ็กเกจ jsonwebtoken ใช้สำหรับ 'สร้าง Token' และ 'ตรวจสอบ Token' ตามลำดับ?",
      options: [
        "jwt.create() และ jwt.check()",
        "jwt.sign() และ jwt.verify()",
        "jwt.encode() และ jwt.decode()",
        "jwt.hash() และ jwt.compare()"
      ],
      answer: 1,
      explanation: "jwt.sign(payload, secret, options) ใช้สร้าง Token และ jwt.verify(token, secret) ใช้ตรวจสอบความถูกต้อง"
    },
    {
      question: "หาก Client ส่ง JWT ที่หมดอายุหรือปลอมแปลงมา ฝั่ง Server ใน Middleware ควรตอบกลับ HTTP Status Code ใด?",
      options: ["200 OK", "400 Bad Request", "401 Unauthorized (Authentication failed)", "404 Not Found"],
      answer: 2,
      explanation: "การยืนยันตัวตนไม่ผ่าน (ไม่มีหรือ Token ผิดพลาด) จะส่งสถานะ 401"
    },
    {
      question: "ข้อใดคือจุดเด่นของ Axios เมื่อใช้เรียก RESTful Web Services?",
      options: [
        "ใช้ได้เฉพาะใน Node.js เท่านั้น ใช้ใน Browser ไม่ได้",
        "ใช้ได้ทั้ง Browser และ Node.js, แปลง JSON อัตโนมัติ, มี Timeout และ CSRF protection",
        "ไม่ต้องรอ Promise (ทำงานแบบ Synchronous)",
        "ใช้แทน Express Server ได้"
      ],
      answer: 1,
      explanation: "Axios ทำงานได้ทั้ง Browser & Node.js มี automatic JSON transformation, timeout, abort และ CSRF protection"
    },
    {
      question: "ใน Axios หากต้องการส่ง Query Parameters เช่น ?number=20&query=pizza ใน axios.get(url, config) ต้องใส่ใน property ชื่อใด?",
      options: ["data", "params", "body", "query"],
      answer: 1,
      explanation: "ใน Axios ใช้ { params: { number: 20, query: 'pizza' } } สำหรับ Query String (ส่วน data ใช้กับ Request Body)"
    },
    {
      question: "เครื่องมือใดในสไลด์ที่ใช้สำหรับทดสอบยิง HTTP Request (GET, POST, PUT, DELETE) ไปยัง Web Service โดยตรง?",
      options: ["W3C Validator", "Postman", "MySQL Workbench", "Vite"],
      answer: 1,
      explanation: "Postman ใช้สำหรับทดสอบและพัฒนา API/Web Services"
    },
    {
      question: "ในการ Debug Node.js ผ่าน VSCode ไฟล์ตั้งค่าใดที่ถูกสร้างขึ้นในแท็บ Debug เพื่อระบุไฟล์เป้าหมาย (program)?",
      options: ["package.json", "launch.json", ".env", "tsconfig.json"],
      answer: 1,
      explanation: "VSCode Debug ใช้ไฟล์ launch.json เพื่อกำหนด environment (Node.js) และ program ที่ต้องการ debug"
    }
  ],

  lec14: [
    {
      question: "คำสั่งใดใช้สร้างโปรเจกต์ React ด้วย Vite และ SWC template?",
      options: [
        "npx create-react-app mytictactoe",
        "npm create vite@latest mytictactoe -- --template react-swc",
        "npm init react-vite",
        "node vite new mytictactoe"
      ],
      answer: 1,
      explanation: "ใช้ npm create vite@latest mytictactoe -- --template react-swc แล้วตามด้วย npm install และ npm run dev"
    },
    {
      question: "SWC (Speedy Web Compiler) ที่ใช้ใน Vite ถูกเขียนขึ้นด้วยภาษาใด?",
      options: ["C++", "Go", "Rust", "Python"],
      answer: 2,
      explanation: "SWC เป็นคอมไพเลอร์ความเร็วสูงสำหรับ JS/TS ที่เขียนด้วยภาษา Rust"
    },
    {
      question: "กระบวนการที่ React เปรียบเทียบ Virtual DOM ใหม่กับ Virtual DOM เดิมเพื่อหาจุดที่เปลี่ยนเรียกว่าอะไร?",
      options: ["Mounting", "Diffing", "Lifting", "Compiling"],
      answer: 1,
      explanation: "React สร้าง Virtual DOM ใหม่แล้วทำ Diffing เพื่อหาความแตกต่าง ก่อนทำ Reconciliation อัปเดตลง Real DOM"
    },
    {
      question: "แนวคิด 'One-Way Data Binding' ใน React หมายถึงอะไร?",
      options: [
        "ข้อมูลไหลจาก Child ขึ้นไปหา Parent อัตโนมัติ",
        "ข้อมูลไหลทางเดียวจาก Parent Component ลงไปยัง Child Component",
        "Component หนึ่งมี State ได้แค่ตัวแปรเดียว",
        "สามารถผูก Event ได้แค่อันเดียวต่อปุ่ม"
      ],
      answer: 1,
      explanation: "One-Way Data Binding ส่งข้อมูลจาก Parent → Child ทำให้ควบคุมและคาดเดาพฤติกรรมแอปได้ง่าย"
    },
    {
      question: "ข้อดีของการทำ Server-Side Rendering (SSR) เทียบกับ Client-Side Rendering (CSR) คือข้อใด?",
      options: [
        "โหลดหน้าแรกได้เร็วขึ้น และทำงานได้ดีขึ้นบนอุปกรณ์สเปกต่ำ",
        "ไม่ต้องใช้ HTML เลย",
        "Browser ไม่ต้องแสดงผลหน้าเว็บ",
        "ไม่จำเป็นต้องมี Server"
      ],
      answer: 0,
      explanation: "SSR Render React ที่ฝั่ง Server ก่อนส่ง HTML ทำให้ Initial page load เร็วและดีต่ออุปกรณ์สเปกต่ำ"
    },
    {
      question: "เบื้องหลังของ JSX เช่น <h1>Hello</h1> จะถูกแปลงเป็นคำสั่ง JavaScript ใด?",
      options: [
        "document.createHTML('h1', 'Hello')",
        "React.createElement('h1', null, 'Hello')",
        "React.renderElement('h1', 'Hello')",
        "JSX.compile('h1', 'Hello')"
      ],
      answer: 1,
      explanation: "JSX จะถูกแปลงเป็น React.createElement(type, props, children)"
    },
    {
      question: "กฎเหล็กของ Props ใน React คือข้อใด?",
      options: [
        "Props สามารถแก้ไขค่าภายใน Child Component ได้ตลอดเวลา",
        "Props เป็น Read-Only (ห้าม Component แก้ไขค่า props ของตัวเองเด็ดขาด)",
        "Props ใช้ได้เฉพาะใน Class Component เท่านั้น",
        "Props เก็บได้เฉพาะตัวเลข"
      ],
      answer: 1,
      explanation: "Golden Rule of Props: Props are Read-Only ห้ามแก้ไขค่า props ภายใน component"
    },
    {
      question: "การอัปเดต State ใน Class Component ที่ถูกต้องต้องทำอย่างไร?",
      options: [
        "this.state.count = 5;",
        "this.setState({ count: 5 });",
        "this.props.count = 5;",
        "state.update({ count: 5 });"
      ],
      answer: 1,
      explanation: "ห้ามแก้ this.state ตรงๆ ต้องใช้ this.setState(...) เสมอ (และถ้าเป็น Array/Object ควร copy เช่น .slice() ก่อน)"
    },
    {
      question: "เทคนิค 'Lifting State Up' ใช้เมื่อใด?",
      options: [
        "เมื่อต้องการลบ State ทิ้งทั้งหมด",
        "เมื่อ Component ลูกหลายตัวต้องใช้หรือแชร์ State ร่วมกัน จึงย้าย State ขึ้นไปเก็บที่ Parent ร่วมกัน",
        "เมื่อต้องการส่งข้อมูลออกจากแอปไปยัง Server",
        "เมื่อต้องการเปลี่ยน Function Component เป็น HTML"
      ],
      answer: 1,
      explanation: "Lifting State Up คือการยก State ขึ้นไปที่ Common Parent แล้วส่งค่าและฟังก์ชันลงมาผ่าน props"
    },
    {
      question: "ใน Lifecycle ของ React เมธอดใดทำงาน 'หลัง' จากที่ Component ถูก Render ขึ้นหน้าจอครั้งแรกแล้ว (นิยมใช้เริ่ม setInterval)?",
      options: ["componentWillMount()", "componentDidMount()", "componentWillUnmount()", "getInitialState()"],
      answer: 1,
      explanation: "componentDidMount() ทำงานหลัง component ถูก mount/render ลง DOM เสร็จแล้ว"
    },
    {
      question: "เมธอด Lifecycle ใดที่ใช้เคลียร์ทรัพยากร เช่น clearInterval(this.triggerID) ก่อนที่ Component จะถูกทำลายออกจาก DOM?",
      options: ["componentDidUpdate()", "componentWillMount()", "componentWillUnmount()", "getDefaultProps()"],
      answer: 2,
      explanation: "componentWillUnmount() ทำงานก่อนที่ component จะถูกถอด/ทำลายออกจาก DOM"
    },
    {
      question: "ความแตกต่างของการจัดการ Event ใน React เทียบกับ HTML DOM คือข้อใด?",
      options: [
        "ใช้ตัวพิมพ์เล็กทั้งหมดเช่น onclick='handleClick()'",
        "ใช้ camelCase (onClick={handleClick}) และห้าม return false ต้องใช้ e.preventDefault()",
        "ต้องเรียก addEventListener ทุกครั้ง",
        "ส่งเป็น String แทนฟังก์ชัน"
      ],
      answer: 1,
      explanation: "React ใช้ camelCase, ส่งฟังก์ชันใน {}, และป้องกันพฤติกรรมเริ่มต้นด้วย e.preventDefault()"
    },
    {
      question: "ในการ Render List ด้วย .map() ใน React เหตุใดจึงต้องใส่ attribute 'key' ที่ไม่ซ้ำกัน?",
      options: [
        "เพื่อทำให้ข้อความเป็นตัวหนา",
        "ช่วยให้ React ระบุได้ว่า Element ใดใน List ถูกเพิ่ม, แก้ไข หรือถูกลบ",
        "เพื่อให้เรียงลำดับจากมากไปน้อยอัตโนมัติ",
        "เป็นข้อบังคับของ CSS Flexbox"
      ],
      answer: 1,
      explanation: "key ช่วยให้ React ติดตามการเปลี่ยนแปลง (changed, updated, deleted) ของแต่ละ item ใน List ได้อย่างแม่นยำ"
    },
    {
      question: "ข้อใดกล่าวถูกต้องเกี่ยวกับ Controlled Form Components ใน React?",
      options: [
        "DOM เป็นผู้ควบคุมค่าของ Input เองทั้งหมด",
        "ทั้ง <input>, <textarea> และ <select> ถูกควบคุมค่าผ่าน State ด้วย attribute value={...} และ onChange",
        "<textarea> ใน React ต้องใส่ค่าไว้ระหว่างแท็กเปิด-ปิดเท่านั้น",
        "<select> ใน React ใช้ attribute selected ที่ <option>"
      ],
      answer: 1,
      explanation: "ใน React Controlled Component ทั้ง <input>, <textarea> และ <select> ใช้ value={this.state.xxx} และ onChange"
    },
    {
      question: "ในการจัดการ Form ที่มีหลาย Input ด้วยฟังก์ชัน handleChange เดียว คำสั่งใดใช้ตั้งชื่อ Property ตาม e.target.name?",
      options: [
        "this.setState({ elementname: value });",
        "this.setState({ [e.target.name]: e.target.value });",
        "this.state[name] = value;",
        "this.setProps({ [name]: value });"
      ],
      answer: 1,
      explanation: "ใช้ ES6 Computed Property Name: this.setState({ [e.target.name]: e.target.value })"
    }
  ],

  es: [
    {
      question: "องค์กรใดเป็นผู้กำหนดมาตรฐาน ECMAScript (ES) และภาษาใดคือ Implementation ที่นิยมที่สุด?",
      options: ["W3C / HTML", "Ecma International / JavaScript", "IETF / HTTP", "ISO / TypeScript"],
      answer: 1,
      explanation: "ECMAScript กำหนดมาตรฐานโดย Ecma International และ JavaScript คือ Implementation ที่นิยมใช้มากที่สุด"
    },
    {
      question: "Promise ใน ES6 มี 3 สถานะ (States) ใดบ้าง?",
      options: [
        "start, running, stop",
        "pending, fulfilled, rejected",
        "waiting, success, error",
        "open, loading, done"
      ],
      answer: 1,
      explanation: "Promise เริ่มต้นที่ pending (result: undefined) แล้วเปลี่ยนเป็น fulfilled (resolve) หรือ rejected (reject)"
    },
    {
      question: "ข้อแตกต่างระหว่างการวนลูปด้วย for...of กับ .forEach() คือข้อใด?",
      options: [
        "for...of ใช้กับ Array ไม่ได้",
        "ใน for...of สามารถใช้คำสั่ง break, continue และ return ได้ (ต่างจาก forEach)",
        "for...of ทำงานช้ากว่าและไม่รองรับ break",
        "ไม่มีความแตกต่าง"
      ],
      answer: 1,
      explanation: "ตามสไลด์ ES6 (หน้า 27): Unlike forEach(), you can use break, continue, and return in for...of"
    },
    {
      question: "ข้อใดกล่าวถูกต้องเกี่ยวกับความแตกต่างระหว่าง Map และ WeakMap?",
      options: [
        "WeakMap ใช้ Key เป็นชนิดข้อมูลใดก็ได้เหมือน Map",
        "Map รองรับ Garbage Collection อัตโนมัติ ส่วน WeakMap ไม่รองรับ",
        "WeakMap ใช้ Key เป็น Object (หรือ Symbol ใน ES2023) เท่านั้น, รองรับ Garbage Collection และไม่มี property .size",
        "WeakMap มีเมธอด keys(), values(), entries()"
      ],
      answer: 2,
      explanation: "WeakMap รับ Key เป็น Object (ES2023 เพิ่ม Symbol), ถูก Garbage Collected ได้เพื่อลด memory leak, ไม่ enumerable และไม่มี .size"
    },
    {
      question: "ผลลัพธ์ของ [10, 30, 25, 48].find((num) => num < 30) คือข้อใด?",
      options: ["[10, 25]", "10", "25", "true"],
      answer: 1,
      explanation: "Array.find() คืนค่าสมาชิก 'ตัวแรก' ที่ผ่านเงื่อนไข (10 < 30 จึงได้ 10)"
    },
    {
      question: "คำสั่งใดใน ES2017 ที่ทำให้ 'World'.padStart(10, 'Hello') ได้ผลลัพธ์เป็นอะไร?",
      options: ["'WorldHello'", "'HelloWorld'", "'     World'", "'Hello'"],
      answer: 1,
      explanation: "padStart(10, 'Hello') เติม 'Hello' ด้านหน้า 'World' ให้ครบความยาว 10 ตัวอักษร ได้ 'HelloWorld'"
    },
    {
      question: "ฟังก์ชันที่ประกาศด้วยคำว่า async (เช่น async function f() { return 2; }) จะคืนค่าออกมาเป็นอะไร?",
      options: ["ตัวเลข 2 ตรงๆ", "Promise ที่ resolve ด้วยค่า 2", "undefined", "Array"],
      answer: 1,
      explanation: "คำว่า async หน้าฟังก์ชันทำให้ฟังก์ชันนั้นคืนค่าเป็น Promise เสมอ จึงเรียก f().then(...) ได้"
    },
    {
      question: "เมธอดใดใน ES2019 ที่รวมการทำงานของ .map() และ .flat() เข้าด้วยกัน?",
      options: ["array.mapFlat()", "array.flatMap()", "array.reduceFlat()", "array.flatten()"],
      answer: 1,
      explanation: "Array.prototype.flatMap() ทำ map แล้ว flat 1 ระดับในขั้นตอนเดียว"
    },
    {
      question: "จาก const nullish = null; const name = 'Wudhichart'; ผลลัพธ์ของ (nullish ?? 'Jidapa') และ (name ?? 'Jidapa') คือข้อใด?",
      options: [
        "'Jidapa' และ 'Wudhichart'",
        "null และ 'Wudhichart'",
        "'Jidapa' และ 'Jidapa'",
        "undefined และ 'Jidapa'"
      ],
      answer: 0,
      explanation: "Nullish coalescing (??) คืนค่าฝั่งขวาเฉพาะเมื่อฝั่งซ้ายเป็น null หรือ undefined เท่านั้น"
    },
    {
      question: "จาก const cars = null; ผลลัพธ์ของ cars?.[3] (Optional Chaining) คือข้อใด?",
      options: ["TypeError", "null", "undefined", "false"],
      answer: 2,
      explanation: "Optional chaining (?.) ช่วยให้เข้าถึง cars?.[3] ได้โดยไม่เกิด TypeError และคืนค่า undefined แทน"
    },
    {
      question: "จาก let x = 1; let y = 0; let z = 5; หลังรัน x &&= z; และ y &&= z; ค่า x และ y จะเป็นเท่าใด?",
      options: ["x = 1, y = 5", "x = 5, y = 0", "x = 5, y = 5", "x = 0, y = 0"],
      answer: 1,
      explanation: "&&= จะกำหนดค่า z ให้ฝั่งซ้ายเฉพาะเมื่อฝั่งซ้ายเป็น truthy (x=1 เป็น truthy จึงได้ 5, y=0 เป็น falsy จึงคง 0)"
    },
    {
      question: "เมธอดใดใน ES2023 ที่แก้ไข/เรียงลำดับ Array โดย 'คืนค่า Array ใหม่' และไม่แก้ Array ต้นฉบับ?",
      options: [
        "reverse(), sort(), splice()",
        "toReversed(), toSorted(), toSpliced(), with()",
        "copyReverse(), copySort()",
        "findLast(), findLastIndex()"
      ],
      answer: 1,
      explanation: "ES2023 เพิ่ม Change Array by Copy: toReversed(), toSorted(), toSpliced(), with()"
    },
    {
      question: "ใน ES2025 หาก A = new Set([1, 2, 3]) และ B = new Set([3, 4, 5]) คำสั่ง A.intersection(B) และ A.difference(B) ได้ผลลัพธ์ใด?",
      options: [
        "Set {3} และ Set {1, 2}",
        "Set {1, 2, 3, 4, 5} และ Set {3}",
        "Set {1, 2} และ Set {4, 5}",
        "Set {3} และ Set {1, 2, 4, 5}"
      ],
      answer: 0,
      explanation: "intersection คือสมาชิกที่ซ้ำกัน ({3}) ส่วน difference คือสมาชิกใน A ที่ไม่อยู่ใน B ({1, 2})"
    },
    {
      question: "ฟีเจอร์ใดใน ES2026 ที่แก้ปัญหา instanceof Error ล้มเหลวเมื่อ Error ถูกโยนข้าม Realm (เช่นจาก <iframe> หรือ Web Worker)?",
      options: ["Error.cause", "Error.isError(value)", "Promise.try()", "Object.hasOwn()"],
      answer: 1,
      explanation: "Error.isError(value) ตรวจสอบได้อย่างแม่นยำข้ามทุก Realm (ต่างจาก instanceof Error ที่ได้ false เมื่อข้าม iframe)"
    },
    {
      question: "ใน ES2026 คำสั่งใดใช้สำหรับ Upsert ค่าใน Map (ดึงค่าถ้ามี หรือแทรกค่าเริ่มต้นถ้ายังไม่มี) และคำสั่งใดใช้รักษาเลข 64-bit ID ใน JSON ไม่ให้ถูกปัดเศษ?",
      options: [
        "Map.upsert() และ JSON.bigInt()",
        "Map.getOrInsert() และ JSON.rawJSON()",
        "Map.setDefault() และ JSON.exact()",
        "Map.findOrCreate() และ JSON.parseExact()"
      ],
      answer: 1,
      explanation: "ES2026 เพิ่ม Map.getOrInsert(key, defaultVal) และ JSON.rawJSON() สำหรับรักษาความแม่นยำของตัวเลขขนาดใหญ่ใน JSON"
    }
  ]
};
