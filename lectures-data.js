const LESSONS = [
  {
    id: "lec1",
    group: "บทที่ 1–2: พื้นฐานเว็บ & HTML5",
    badge: "Lec 1",
    shortTitle: "Internet, WWW & HTML5 (Part I)",
    title: "Lecture 1: พื้นฐาน Internet, WWW และ HTML5 (Part I)",
    summary: "ทำความเข้าใจโครงสร้าง Internet, TCP/IP, IP/Port, DNS, URL, HTTP และกฎพื้นฐานของการเขียน HTML5 รวมถึง Tag สำคัญและตาราง",
    html: `
      <div class="card">
        <h3>1. พื้นฐาน Internet และเครือข่าย (Networking Fundamentals)</h3>
        <p><strong>Internet</strong> คือระบบเครือข่ายคอมพิวเตอร์ที่ใหญ่ที่สุดในโลก โดยใช้มาตรฐานการสื่อสารกลางที่เรียกว่า <strong>TCP/IP</strong></p>
        <h4>องค์ประกอบหลักของ Internet</h4>
        <ul>
          <li><strong>Client (ฝั่งผู้ใช้):</strong> เครื่องคอมพิวเตอร์หรือ Browser ที่ทำหน้าที่ <strong>ร้องขอ (Request)</strong> ข้อมูลหรือบริการ</li>
          <li><strong>Server (ฝั่งผู้ให้บริการ):</strong> เครื่องที่ทำหน้าที่ <strong>ตอบกลับ (Response)</strong> ข้อมูลหรือบริการ เช่น Web Server, Mail Server</li>
          <li><strong>Router / Gateway:</strong> อุปกรณ์เชื่อมต่อเครือข่าย 2 เครือข่ายเข้าด้วยกัน</li>
          <li><strong>Firewall:</strong> อุปกรณ์จัดการความปลอดภัยของข้อมูลที่เข้า-ออกเครือข่าย</li>
        </ul>
        <h4>TCP/IP, IP Address, Port และ DNS</h4>
        <ul>
          <li><strong>TCP (Transmission Control Protocol):</strong> หั่นข้อมูลออกเป็น <strong>Packets</strong> ที่ต้นทาง แล้วประกอบกลับเป็นข้อมูลเดิมที่ปลายทาง</li>
          <li><strong>IP (Internet Protocol):</strong> ส่ง/นำทาง Packets ไปยังที่อยู่ปลายทาง (<strong>IPv4</strong> รูปแบบ <code>###.###.###.###</code> แต่ละชุดมีค่า <code>0–255</code>)</li>
          <li><strong>Port (เปรียบเทียบง่ายๆ):</strong> <em>IP Address คือเลขที่อาคาร ส่วน Port คือเลขห้องของบริการนั้นๆ</em></li>
        </ul>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Service</th><th>Port มาตรฐาน (จำให้แม่น)</th><th>หน้าที่</th></tr></thead>
            <tbody>
              <tr><td><strong>HTTP</strong></td><td><code>80</code></td><td>รับส่งหน้าเว็บ</td></tr>
              <tr><td><strong>FTP</strong></td><td><code>21</code></td><td>รับส่งไฟล์</td></tr>
              <tr><td><strong>Telnet</strong></td><td><code>23</code></td><td>ควบคุมเครื่องระยะไกล</td></tr>
              <tr><td><strong>SMTP</strong></td><td><code>25</code></td><td>ส่งอีเมล</td></tr>
            </tbody>
          </table>
        </div>
        <ul>
          <li><strong>Domain Name & DNS:</strong> ชื่อโดเมนจัดเรียงเป็นลำดับชั้น (Hierarchy) เช่น <code>student.mahidol.ac.th</code> โดยมี <strong>DNS (Domain Name Server)</strong> ทำหน้าที่แปลง Domain Name เป็น IP Address (เช่น <code>www.google.com.</code> → <code>66.249.89.104</code>)</li>
        </ul>
      </div>

      <div class="card">
        <h3>2. World Wide Web (WWW), HTTP และ URL</h3>
        <p><strong>WWW</strong> ถูกนำเสนอในปี 1992 โดย <strong>Tim Berners-Lee</strong> เป็นบริการข้อมูลบน Internet ที่เชื่อมโยงกันด้วย <strong>Hyperlinks</strong> และสื่อสารผ่านโปรโตคอล <strong>HTTP</strong></p>
        <p><strong>การทำงาน:</strong> Web Browser ส่ง <strong>HTTP Request</strong> (พร้อม URL) ไปยัง Web Server → Server ตอบกลับมาเป็น <strong>HTTP Response</strong> ที่มีเอกสาร HTML → Browser แปลผล HTML/CSS เพื่อแสดงหน้าเว็บ</p>
        <h4>ส่วนประกอบของ URL (Uniform Resource Locator)</h4>
        <p>ตัวอย่าง: <code>http://john:secret@www.example.com:8080/demo/index.html</code></p>
        <ul>
          <li><code>http</code> = <strong>Protocol</strong></li>
          <li><code>john:secret</code> = <strong>Username : Password</strong></li>
          <li><code>www.example.com</code> = <strong>Domain Name</strong></li>
          <li><code>8080</code> = <strong>Port</strong></li>
          <li><code>/demo/index.html</code> = <strong>Path</strong></li>
        </ul>
      </div>

      <div class="card">
        <h3>3. โครงสร้างหลักและกฎการเขียน HTML5</h3>
        <p><strong>HTML (HyperText Markup Language)</strong> ใช้กำหนดโครงสร้างหน้าเว็บ บันทึกเป็นไฟล์ <code>.html</code> หรือ <code>.htm</code></p>
        <pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang="en"&gt;
&lt;head&gt;
    &lt;title&gt;I Love HTML&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
    &lt;!-- นี่คือ Comment --&gt;
    &lt;h1&gt;หัวข้อใหญ่สุด&lt;/h1&gt;
    &lt;p&gt;ย่อหน้าแรก&lt;br&gt;ขึ้นบรรทัดใหม่ตรงนี้&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
        <div class="callout callout-exam">
          <span class="callout-title">🔥 กฎเหล็ก HTML ที่ออกสอบบ่อย</span>
          <ul>
            <li><code>&lt;!DOCTYPE html&gt;</code> ต้องอยู่ <strong>บรรทัดแรกสุด</strong> ก่อน <code>&lt;html&gt;</code> เสมอ</li>
            <li><strong>Case-insensitive:</strong> พิมพ์ตัวเล็ก/ใหญ่ก็ได้ แต่แนะนำให้ใช้ <strong>ตัวพิมพ์เล็ก (lowercase)</strong> ทั้งหมด</li>
            <li><strong>ห้ามซ้อนเหลื่อมกัน (Never overlapped):</strong> ซ้อนข้างในได้ (<code>&lt;p&gt;&lt;b&gt;text&lt;/b&gt;&lt;/p&gt;</code> ✅) แต่ห้ามปิดสลับลำดับ (<code>&lt;p&gt;&lt;b&gt;text&lt;/p&gt;&lt;/b&gt;</code> ❌)</li>
            <li><strong>Unknown Tags:</strong> ถ้า Browser ไม่รู้จัก Tag ไหน มันจะ <strong>ข้าม/เพิกเฉย (Ignore)</strong> โดยไม่แจ้ง Error</li>
            <li><strong>Comment:</strong> ใช้ <code>&lt;!-- ... --&gt;</code> (มี <code>!</code> แค่ฝั่งเปิดเท่านั้น)</li>
            <li><strong>ตรวจสอบไวยากรณ์:</strong> ใช้ W3C Markup Validator (<code>validator.w3.org</code>)</li>
          </ul>
        </div>
      </div>

      <div class="card">
        <h3>4. Tags พื้นฐาน, Links, Lists, Images, Entities และ Tables</h3>
        <ul>
          <li><strong>Headings (<code>&lt;h1&gt;</code>–<code>&lt;h6&gt;</code>):</strong> <code>h1</code> ใหญ่สุด, <code>h6</code> เล็กสุด (เว้นบรรทัดบน-ล่างให้อัตโนมัติ)</li>
          <li><strong>Paragraph (<code>&lt;p&gt;</code>):</strong> ช่องว่าง/ขึ้นบรรทัดใหม่หลายๆ อันติดกันในโค้ดจะถูกยุบเหลือ <strong>ช่องว่างเดียว</strong>; ใช้ <code>&lt;br&gt;</code> เพื่อบังคับขึ้นบรรทัดใหม่ (ไม่มี tag ปิด)</li>
          <li><strong>Hyperlink (<code>&lt;a href="..."&gt;</code>):</strong>
            <ul>
              <li><strong>Absolute Path:</strong> URL เต็ม เช่น <code>https://www.google.com</code></li>
              <li><strong>Relative Path:</strong> อ้างอิงจากตำแหน่งไฟล์ปัจจุบัน เช่น <code>1_headings.html</code></li>
              <li><strong>Email Link:</strong> <code>&lt;a href="mailto:abc@example.com"&gt;Send Email&lt;/a&gt;</code></li>
            </ul>
          </li>
          <li><strong>Lists:</strong> <code>&lt;ol&gt;</code> (มีตัวเลข), <code>&lt;ul&gt;</code> (จุด bullet) ใช้คู่กับ <code>&lt;li&gt;</code>, และ <code>&lt;dl&gt;</code> (Definition List) ใช้ <code>&lt;dt&gt;</code> (คำศัพท์) + <code>&lt;dd&gt;</code> (คำอธิบาย)</li>
          <li><strong>Images (<code>&lt;img src="..." alt="..."&gt;</code>):</strong> ไม่มี tag ปิด, <code>alt</code> ใช้แสดงข้อความแทนเมื่อรูปโหลดไม่ได้หรือให้ Screen Reader อ่าน (ไฟล์นิยม: GIF, JPEG, PNG, SVG)</li>
        </ul>
        <h4>Character Entities ที่ควรจำ (Case-sensitive!)</h4>
        <div class="table-wrap">
          <table>
            <thead><tr><th>ผลลัพธ์</th><th>ความหมาย</th><th>Entity Name</th><th>Entity Number</th></tr></thead>
            <tbody>
              <tr><td>(เว้นวรรค)</td><td>non-breaking space</td><td><code>&amp;nbsp;</code></td><td><code>&amp;#160;</code></td></tr>
              <tr><td><code>&lt;</code> / <code>&gt;</code></td><td>น้อยกว่า / มากกว่า</td><td><code>&amp;lt;</code> / <code>&amp;gt;</code></td><td><code>&amp;#60;</code> / <code>&amp;#62;</code></td></tr>
              <tr><td><code>&amp;</code></td><td>ampersand</td><td><code>&amp;amp;</code></td><td><code>&amp;#38;</code></td></tr>
              <tr><td><code>&quot;</code> / <code>'</code></td><td>ฟันหนู / apostrophe</td><td><code>&amp;quot;</code> / <code>&amp;apos;</code></td><td><code>&amp;#34;</code> / <code>&amp;#39;</code></td></tr>
              <tr><td><code>©</code> / <code>®</code></td><td>copyright / trademark</td><td><code>&amp;copy;</code> / <code>&amp;reg;</code></td><td><code>&amp;#169;</code> / <code>&amp;#174;</code></td></tr>
              <tr><td><code>×</code> / <code>÷</code></td><td>คูณ / หาร</td><td><code>&amp;times;</code> / <code>&amp;divide;</code></td><td><code>&amp;#215;</code> / <code>&amp;#247;</code></td></tr>
            </tbody>
          </table>
        </div>
        <h4>HTML Tables (<code>&lt;table&gt;</code>)</h4>
        <ul>
          <li><code>&lt;tr&gt;</code> = แถว, <code>&lt;th&gt;</code> = หัวตาราง (<strong>ตัวหนา + จัดกลางอัตโนมัติ</strong>), <code>&lt;td&gt;</code> = ช่องข้อมูล (ชิดซ้าย)</li>
          <li><strong>ไม่มีเส้นขอบเป็นค่าเริ่มต้น</strong> ต้องใส่ CSS เช่น <code>border: 1px solid black;</code></li>
          <li><strong>ผสานช่อง:</strong> <code>colspan="3"</code> (รวม 3 คอลัมน์ไปทางขวา) และ <code>rowspan="2"</code> (รวม 2 แถวลงด้านล่าง)</li>
        </ul>
      </div>
    `
  },
  {
    id: "lec2",
    group: "บทที่ 1–2: พื้นฐานเว็บ & HTML5",
    badge: "Lec 2",
    shortTitle: "HTML5 Media, Forms & Semantics",
    title: "Lecture 2: HTML5 Media, Forms, Validation และ Semantic Tags",
    summary: "การใส่เสียง/วิดีโอ/YouTube, การสร้าง Form และ Input ชนิดต่างๆ, การตรวจสอบข้อมูลด้วย HTML5 & Regex, GET vs POST และ Semantic Layout",
    html: `
      <div class="card">
        <h3>1. HTML5 Media (Audio, Video, YouTube)</h3>
        <ul>
          <li><strong><code>&lt;audio&gt;</code>:</strong> รองรับ MP3, WAV, OGG; ใช้ attribute <code>controls</code> (แสดงปุ่มเล่น), <code>autoplay</code></li>
          <li><strong><code>&lt;video&gt;</code>:</strong> รองรับ MP4, WebM, OGG; ใส่หลาย <code>&lt;source&gt;</code> เพื่อ fallback ได้</li>
          <li><strong>YouTube:</strong> ฝังด้วย <code>&lt;iframe src="https://www.youtube.com/embed/VIDEO_ID"&gt;&lt;/iframe&gt;</code></li>
        </ul>
        <pre><code>&lt;video width="320" height="240" controls&gt;
  &lt;source src="small.mp4" type="video/mp4"&gt;
  &lt;source src="small.ogg" type="video/ogg"&gt;
  Your browser does not support the video tag.
&lt;/video&gt;</code></pre>
      </div>

      <div class="card">
        <h3>2. HTML Forms &amp; Input Types</h3>
        <p><strong>กฎสำคัญ:</strong> Element ของฟอร์มทั้งหมดต้องอยู่ภายในแท็ก <code>&lt;form&gt;...&lt;/form&gt;</code></p>
        <ul>
          <li><code>&lt;label for="id"&gt;</code>: ผูกข้อความกับ input (คลิกข้อความแล้วโฟกัสช่องได้ + ช่วย Screen Reader)</li>
          <li><code>&lt;fieldset&gt;</code> + <code>&lt;legend&gt;</code>: ตีกรอบจัดกลุ่มฟอร์มพร้อมหัวข้อกรอบ</li>
          <li><code>&lt;textarea rows="3" cols="20"&gt;</code>: กล่องข้อความหลายบรรทัด</li>
          <li><code>&lt;select&gt;</code> + <code>&lt;option value="..." selected&gt;</code>: เมนู Drop-down</li>
          <li><code>&lt;button type="..."&gt;</code>: มี 3 แบบคือ <code>button</code> (ปุ่มทั่วไป/เรียก JS), <code>reset</code> (ล้างค่า), <code>submit</code> (ส่งฟอร์ม)</li>
          <li><strong><code>&lt;input type="..."&gt;</code> ที่พบบ่อย:</strong> <code>text</code>, <code>password</code> (บังตัวอักษร), <code>radio</code> (เลือกได้ข้อเดียว — <strong>ต้องตั้ง <code>name</code> เหมือนกัน</strong>), <code>checkbox</code> (เลือกได้หลายข้อ), <code>tel</code>, <code>email</code>, <code>date</code> (รองรับ <code>min</code>/<code>max</code>), <code>time</code>, <code>month</code>, <code>week</code>, <code>datetime-local</code></li>
        </ul>
      </div>

      <div class="card">
        <h3>3. Form Validation &amp; Submission (GET vs POST)</h3>
        <p>การตรวจสอบข้อมูลฝั่ง Client ทำได้ 2 วิธีคือ <strong>HTML5 Attributes</strong> และ <strong>JavaScript</strong></p>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Attribute</th><th>หน้าที่</th><th>ตัวอย่าง</th></tr></thead>
            <tbody>
              <tr><td><code>required</code></td><td>บังคับให้กรอกห้ามเว้นว่าง</td><td><code>&lt;input type="email" required&gt;</code></td></tr>
              <tr><td><code>min</code> / <code>max</code></td><td>กำหนดค่าต่ำสุด / สูงสุด</td><td><code>max="2010-01-01"</code></td></tr>
              <tr><td><code>placeholder</code></td><td>ข้อความแนะนำจางๆ ในช่อง</td><td><code>placeholder="Your e-mail"</code></td></tr>
              <tr><td><code>pattern</code></td><td>กำหนดรูปแบบด้วย Regular Expression</td><td><code>pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}"</code></td></tr>
              <tr><td><code>title</code></td><td>ข้อความอธิบายรูปแบบที่ต้องการเมื่อกรอกผิด</td><td><code>title="Mobile: XXX-XXX-XXXX"</code></td></tr>
            </tbody>
          </table>
        </div>
        <h4>ตัวอย่าง Regex ที่ออกสอบบ่อย</h4>
        <ul>
          <li><code>[A-Za-z]{3}</code> → ตัวอักษรภาษาอังกฤษ 3 ตัวเท่านั้น (เช่น <code>THA</code>)</li>
          <li><code>[A-Z]{5,}</code> → ตัวพิมพ์ใหญ่ 5 ตัวขึ้นไป (เช่น <code>HELLO</code>)</li>
          <li><code>.{2,4}</code> → อักขระใดๆ ก็ได้ความยาว 2 ถึง 4 ตัว</li>
          <li><code>[0-9]{2}88[0-9]{3}</code> → ตัวเลข 2 ตัว + เลข <code>88</code> + ตัวเลข 3 ตัว (เช่น <code>6288999</code>)</li>
        </ul>
        <div class="callout callout-exam">
          <span class="callout-title">🔥 ขั้นตอนส่งฟอร์ม &amp; GET vs POST</span>
          <p>เมื่อกด Submit → Browser ทำ <strong>Validation</strong> ก่อน → ถ้าผ่านจึงส่งข้อมูลไปยังปลายทางที่ระบุใน <code>action</code> ด้วยวิธีใน <code>method</code>:</p>
          <ul>
            <li><strong><code>GET</code>:</strong> แนบข้อมูลต่อท้าย <strong>URL</strong> เป็นคู่ <code>name=value</code> (เช่น <code>?fname=John&amp;lname=Doe</code>)</li>
            <li><strong><code>POST</code>:</strong> แพ็กข้อมูลซ่อนไว้ใน <strong>HTTP Packet Body</strong> (ไม่โชว์บน URL)</li>
          </ul>
        </div>
      </div>

      <div class="card">
        <h3>4. HTML5 Semantic Elements</h3>
        <p>ใช้แทน <code>&lt;div class="header"&gt;</code> เพื่อสื่อความหมายให้ <strong>Search Engine (SEO)</strong> และ <strong>Screen Reader</strong> เข้าใจโครงสร้างหน้าเว็บ</p>
        <ul>
          <li><code>&lt;header&gt;</code>: ส่วนหัวของหน้าหรือ Section</li>
          <li><code>&lt;nav&gt;</code>: แถบเมนูนำทาง</li>
          <li><code>&lt;section&gt;</code>: ส่วนแบ่งเนื้อหาทั่วไปในเอกสาร</li>
          <li><code>&lt;article&gt;</code>: <strong>เนื้อหาที่สมบูรณ์ในตัวเอง (Independent &amp; self-contained)</strong> เช่น บทความ, ข่าว, คอมเมนต์</li>
          <li><code>&lt;aside&gt;</code>: แถบด้านข้าง (Sidebar)</li>
          <li><code>&lt;footer&gt;</code>: ส่วนท้ายเว็บ</li>
        </ul>
        <div class="callout callout-tip">
          <span class="callout-title">💡 ข้อควรจำ: &lt;article&gt; vs &lt;section&gt;</span>
          <code>&lt;article&gt;</code> สามารถซ้อนอยู่ใน <code>&lt;section&gt;</code> ได้ <strong>และ</strong> <code>&lt;section&gt;</code> ก็สามารถซ้อนอยู่ใน <code>&lt;article&gt;</code> ได้เช่นกัน!
        </div>
      </div>
    `
  },
  {
    id: "lec3",
    group: "บทที่ 3–4: CSS & Responsive Design",
    badge: "Lec 3",
    shortTitle: "CSS Selectors, Specificity & Box Model",
    title: "Lecture 3: Cascading Style Sheet (Part I)",
    summary: "ไวยากรณ์ CSS, Selectors, ลำดับความสำคัญ (Specificity), 3 วิธีใส่ CSS, Box Model, หน่วยวัด และ Float/Clear",
    html: `
      <div class="card">
        <h3>1. ไวยากรณ์ CSS และ Selectors</h3>
        <p>CSS แยกส่วนการตกแต่ง (Presentation) ออกจากโครงสร้าง HTML: <code>selector { property: value; }</code> (Comment ใช้ <code>/* ... */</code>)</p>
        <div class="table-wrap">
          <table>
            <thead><tr><th>ประเภท Selector</th><th>ตัวอย่าง</th><th>ความหมาย</th></tr></thead>
            <tbody>
              <tr><td>Universal</td><td><code>*</code></td><td>เลือกทุก Element ในหน้า</td></tr>
              <tr><td>Element</td><td><code>p</code></td><td>เลือกแท็ก <code>&lt;p&gt;</code> ทั้งหมด</td></tr>
              <tr><td>Class</td><td><code>.clsSp</code> หรือ <code>p.clsSp</code></td><td>เลือกที่มี <code>class="clsSp"</code> (1 Element ใส่หลาย Class ได้โดยเว้นวรรค เช่น <code>class="line red"</code>)</td></tr>
              <tr><td>ID</td><td><code>#p1</code></td><td>เลือก Element เฉพาะที่มี <code>id="p1"</code> (ไม่ควรซ้ำ)</td></tr>
              <tr><td>Grouping</td><td><code>#p1, .clsSp</code></td><td>ใช้สไตล์เดียวกันกับหลาย Selector</td></tr>
              <tr><td>Descendant</td><td><code>article p</code></td><td>เลือก <code>&lt;p&gt;</code> ทุกตัวที่อยู่ข้างใน <code>&lt;article&gt;</code></td></tr>
              <tr><td>Pseudo-class</td><td><code>a:hover</code>, <code>a:active</code></td><td>เลือกตามสถานะ เช่น ตอนเอาเมาส์ชี้ (<code>:hover</code>) หรือตอนคลิก (<code>:active</code>)</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h3>2. CSS Specificity &amp; Cascading Order (ออกสอบแน่นอน!)</h3>
        <div class="callout callout-exam">
          <span class="callout-title">🔥 กฎการชนะเมื่อ CSS ชนกัน (ลำดับความสำคัญ)</span>
          <ol>
            <li><strong>ดูวิธีใส่ CSS (Cascading Order):</strong><br>
              <strong>Inline CSS</strong> (<code>style="..."</code>) &gt; <strong>Internal CSS</strong> (<code>&lt;style&gt;</code>) ≈ <strong>External CSS</strong> (<code>&lt;link&gt;</code>) &gt; <strong>Browser Default</strong><br>
              <em>*ข้อควรระวัง:</em> Internal และ External มีศักดิ์เท่ากัน! อันไหนเขียนไว้ <strong>ทีหลัง</strong> ใน <code>&lt;head&gt;</code> จะทับอันก่อนหน้า (ถ้า Specificity เท่ากัน)
            </li>
            <li><strong>ดูความเจาะจง (Specificity):</strong><br>
              <strong>ID (<code>#id</code>) &gt; Class (<code>.class</code>) &gt; Element (<code>tag</code>)</strong><br>
              เช่น <code>h1.green</code> (Element + Class) ชนะ <code>h1</code> (Element อย่างเดียว)!
            </li>
            <li><strong>ถ้า Specificity เท่ากัน:</strong> กฎที่เขียน <strong>ทีหลัง (ล่างกว่า)</strong> เป็นฝ่ายชนะ</li>
          </ol>
        </div>
      </div>

      <div class="card">
        <h3>3. Box Model, Units, Float &amp; Alignment</h3>
        <p><strong>CSS Box Model (จากในสุดออกนอกสุด):</strong><br>
          <code>Content</code> (เนื้อหา) → <code>Padding</code> (ระยะห่างในกรอบ) → <code>Border</code> (เส้นขอบ) → <code>Margin</code> (ระยะห่างนอกกรอบ)</p>
        <ul>
          <li><strong>Border Shorthand:</strong> <code>border: 5px solid gray;</code> (ความหนา, รูปแบบ เช่น <code>solid</code>/<code>dashed</code>/<code>dotted</code>, สี) และ <code>border-radius</code> ทำมุมมน</li>
          <li><strong>หน่วยวัด (CSS Units):</strong>
            <ul>
              <li><strong>Absolute (ตายตัว):</strong> <code>px</code>, <code>pt</code>, <code>cm</code>, <code>mm</code>, <code>in</code></li>
              <li><strong>Relative (ยืดหยุ่นตามหน้าจอ/ฟอนต์):</strong> <code>%</code>, <code>em</code>, <code>rem</code>, <code>vm</code></li>
            </ul>
          </li>
          <li><strong>จัดกึ่งกลางแนวนอน:</strong> <code>width: 80%; margin: auto;</code></li>
          <li><strong>Float &amp; Clear:</strong> <code>float: left | right | none;</code> ใช้ลอยกล่องไปซ้าย/ขวา และ <code>clear: left | right | both;</code> เพื่อไม่ให้ Element ถัดไปไหลขึ้นไปซ้อน</li>
          <li><strong>แต่งลิงก์เมนู:</strong> <code>display: block;</code> (ให้เต็มความกว้างและคลิกง่าย) + <code>text-decoration: none;</code> (เอาเส้นใต้ลิงก์ออก)</li>
        </ul>
      </div>
    `
  },
  {
    id: "lec4",
    group: "บทที่ 3–4: CSS & Responsive Design",
    badge: "Lec 4",
    shortTitle: "Flexbox, RWD & Bootstrap 5",
    title: "Lecture 4: CSS Layouts, Flexbox, Media Queries และ Bootstrap 5",
    summary: "5 วิธีจัด Layout หลายคอลัมน์, การใช้ Flexbox, แนวคิด Mobile-First + Media Queries และระบบ Grid 12 คอลัมน์ของ Bootstrap 5",
    html: `
      <div class="card">
        <h3>1. 5 วิธีจัด Layout หลายคอลัมน์</h3>
        <ol>
          <li><strong>HTML Tables:</strong> ❌ <em>ไม่แนะนำ</em> ใช้ทำ Layout (ควรใช้เฉพาะแสดงข้อมูลตาราง)</li>
          <li><strong>CSS Float:</strong> ใช้ <code>float: left;</code> + Clearfix (<code>.row::after { content: ""; display: table; clear: both; }</code>)</li>
          <li><strong>CSS Flexbox:</strong> จัดวางยืดหยุ่น 1 มิติ (แถวหรือคอลัมน์) โดยไม่ต้องพึ่ง float</li>
          <li><strong>CSS Framework:</strong> เช่น <strong>Bootstrap</strong>, Tailwind CSS, Bulma (เร็วและมี Component สำเร็จรูป)</li>
          <li><strong>CSS Grid:</strong> จัดวาง 2 มิติ (ทั้งแถวและคอลัมน์พร้อมกัน)</li>
        </ol>
      </div>

      <div class="card">
        <h3>2. CSS Flexbox (หัวใจของการจัด Layout)</h3>
        <p>กำหนด <code>display: flex;</code> ที่ตัวแม่ (<strong>Flex Container</strong>) เพื่อควบคุมลูกๆ (<strong>Flex Items</strong>) ข้างใน:</p>
        <ul>
          <li><code>flex-direction</code>: ทิศทางเรียงลูก → <code>row</code> | <code>row-reverse</code> | <code>column</code> | <code>column-reverse</code></li>
          <li><code>flex-wrap</code>: ขึ้นบรรทัดใหม่เมื่อล้น → <code>nowrap</code> | <code>wrap</code> | <code>wrap-reverse</code></li>
          <li><code>justify-content</code>: จัดแนว <strong>แกนหลัก (Main Axis)</strong> → <code>flex-start</code> | <code>center</code> | <code>flex-end</code> | <code>space-between</code> | <code>space-around</code> | <code>space-evenly</code></li>
          <li><code>align-items</code>: จัดแนว <strong>แกนขวาง (Cross Axis)</strong> → <code>flex-start</code> | <code>center</code> | <code>flex-end</code></li>
        </ul>
      </div>

      <div class="card">
        <h3>3. Responsive Web Design (RWD) &amp; Mobile-First</h3>
        <p><strong>RWD</strong> คือการออกแบบเว็บให้แสดงผลสวยงามทุกขนาดหน้าจอด้วย HTML + CSS</p>
        <ul>
          <li><strong>Tag บังคับใน <code>&lt;head&gt;</code>:</strong><br>
            <code>&lt;meta name="viewport" content="width=device-width, initial-scale=1.0" /&gt;</code></li>
          <li><strong>Mobile-First Approach:</strong> เขียน CSS พื้นฐานสำหรับ <strong>จอมือถือก่อน</strong> (เช่น <code>flex-direction: column;</code>) แล้วค่อยใช้ Media Query <code>min-width</code> ปรับเมื่อจอใหญ่ขึ้น</li>
        </ul>
        <pre><code>/* มือถือ: เมนูเรียงลงแนวตั้ง */
.container { display: flex; flex-direction: column; }

/* จอใหญ่กว่าหรือเท่ากับ 600px: เรียงแนวนอน */
@media screen and (min-width: 600px) {
  .container { flex-direction: row; }
}</code></pre>
      </div>

      <div class="card">
        <h3>4. Bootstrap 5 &amp; 12-Column Grid System</h3>
        <p>Bootstrap ใช้ Flexbox เป็นฐาน และแบ่งหน้าจอออกเป็น <strong>12 คอลัมน์ต่อ 1 แถว</strong></p>
        <h4>4 ขั้นตอนสร้างหน้าเว็บด้วย Bootstrap</h4>
        <ol>
          <li>เตรียมโครง HTML5 พร้อม <code>&lt;meta name="viewport" ...&gt;</code></li>
          <li>ใส่ลิงก์ Bootstrap CSS และ JS Bundle ผ่าน CDN ใน <code>&lt;head&gt;</code></li>
          <li>วางโครงสร้างลำดับชั้น: <strong>Container → Row (<code>.row</code>) → Column (<code>.col-*</code>)</strong>
            <ul>
              <li><code>.container</code>: ความกว้างปรับตาม Breakpoint</li>
              <li><code>.container-fluid</code>: กว้าง <code>100%</code> ทุกขนาดจอ</li>
              <li>ผลรวมตัวเลขคอลัมน์ใน 1 <code>.row</code> ต้อง <strong>ไม่เกิน 12</strong> (เช่น <code>.col-sm-8</code> + <code>.col-sm-4</code>)</li>
              <li><code>.col-sm-6</code> หมายถึงเรียงข้างกันเมื่อจอ <code>&gt;= 576px</code> และ <strong>ซ้อนแนวตั้งอัตโนมัติ</strong> เมื่อจอมือถือ (<code>&lt; 576px</code>)</li>
            </ul>
          </li>
          <li>ตกแต่งด้วย Utility &amp; Component Classes เช่น <code>display-3</code>, <code>text-center</code>, Navbar, Card, Modal</li>
        </ol>
      </div>
    `
  },
  {
    id: "lec5",
    group: "บทที่ 5–6: JavaScript, OOP & DOM",
    badge: "Lec 5",
    shortTitle: "Introduction to JavaScript",
    title: "Lecture 5: Introduction to JavaScript & Control Structures",
    summary: "ตัวแปร (var/let/const), Data Types ทั้ง 6 ชนิด, Built-in Objects, Operators, Precedence และโครงสร้างควบคุม (if, switch, loops) พร้อมกรณีศึกษา Tic-Tac-Toe",
    html: `
      <div class="card">
        <h3>1. JavaScript คืออะไร และใส่อย่างไร?</h3>
        <p><strong>JavaScript (JS)</strong> เป็นภาษาสคริปต์แบบ <strong>Interpreted</strong> (รันทันทีไม่ต้องคอมไพล์ล่วงหน้า) ที่ช่วยเพิ่มความโต้ตอบให้หน้าเว็บ</p>
        <ul>
          <li><strong>แบบ Internal:</strong> เขียนใน <code>&lt;script&gt;...&lt;/script&gt;</code> (ใส่ได้ทั้งใน <code>&lt;head&gt;</code> และ <code>&lt;body&gt;</code>)</li>
          <li><strong>แบบ External:</strong> <code>&lt;script src="myScript.js"&gt;&lt;/script&gt;</code> (<strong>ห้ามใส่แท็ก <code>&lt;script&gt;</code> ข้างในไฟล์ <code>.js</code></strong>)</li>
          <li><strong>แสดงผล:</strong> <code>console.log()</code> (เปิดดูด้วย <code>F12</code> บน Windows / <code>Option+Cmd+J</code> บน Mac)</li>
        </ul>
      </div>

      <div class="card">
        <h3>2. ตัวแปร: <code>var</code> vs <code>let</code> vs <code>const</code></h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>คำสั่ง</th><th>Scope</th><th>ประกาศซ้ำได้ไหม?</th><th>เปลี่ยนค่าได้ไหม?</th></tr></thead>
            <tbody>
              <tr><td><code>var</code></td><td>Function / Global scope (ทะลุ block <code>{}</code> ได้)</td><td>ได้ ✅</td><td>ได้ ✅</td></tr>
              <tr><td><code>let</code></td><td>Block scope (อยู่แค่ใน <code>{...}</code>)</td><td>ไม่ได้ ❌</td><td>ได้ ✅</td></tr>
              <tr><td><code>const</code></td><td>Block scope (ค่าคงที่)</td><td>ไม่ได้ ❌</td><td>ไม่ได้ ❌</td></tr>
            </tbody>
          </table>
        </div>
        <pre><code>var i = 5;
for (var i = 0; i &lt; 10; i++) {}
console.log(i); // ได้ 10 เพราะ var ทะลุ block!

let n = 2;
{ let n = 5; }
console.log(n); // ได้ 2 เพราะ let แยกตาม block</code></pre>
      </div>

      <div class="card">
        <h3>3. Data Types (6 ชนิด) &amp; Built-in Objects</h3>
        <p>JS เป็นภาษาแบบ <strong>Weakly Typed</strong> (ตัวแปรเดียวกันเปลี่ยนชนิดข้อมูลระหว่างรันได้ เช็กด้วย <code>typeof</code>) มี 6 ชนิดหลัก: <code>Boolean</code>, <code>Number</code>, <code>String</code>, <code>Null</code>, <code>Undefined</code> (ประกาศแต่ยังไม่ใส่ค่า), และ <code>Object</code></p>
        <ul>
          <li><strong>User-defined Object &amp; Reference:</strong> ถ้าทำ <code>a = b</code> จะชี้ Object ก้อนเดียวกัน! เข้าถึง Property ได้ 2 แบบคือ <code>obj.age</code> หรือ <code>obj["parking permit"]</code> (แบบวงเล็บเหลี่ยมใช้เมื่อชื่อมีเว้นวรรคหรือใช้ตัวแปรเป็น Key)</li>
          <li><strong><code>Number</code>:</strong> <code>Number.parseInt("10.569")</code> → <code>10</code>, <code>Number.parseInt("Hello")</code> → <code>NaN</code>, เช็กด้วย <code>Number.isNaN()</code></li>
          <li><strong><code>Math</code> (ไม่มี Constructor เรียกใช้ตรงๆ):</strong> <code>Math.PI</code>, <code>Math.pow(x,y)</code>, <code>Math.round(x)</code>, <code>Math.abs(x)</code></li>
          <li><strong><code>Date</code>:</strong> <code>new Date("2017-08-13T10:20:30")</code>, <code>getDate()</code>, <code>getDay()</code>, <code>getFullYear()</code></li>
          <li><strong><code>Array</code>:</strong> <code>push()</code> (เพิ่มท้าย), <code>pop()</code> (ดึงท้ายออก), <code>indexOf()</code>, <code>forEach()</code>, <code>map()</code>, <code>filter()</code>, <code>includes()</code>, <code>Array.isArray()</code></li>
          <li><strong><code>String</code>:</strong> <code>.length</code>, <code>charAt(i)</code>, <code>split(" ")</code>, <code>substring(start, end)</code></li>
        </ul>
      </div>

      <div class="card">
        <h3>4. Operators &amp; Control Structures</h3>
        <div class="callout callout-exam">
          <span class="callout-title">🔥 จุดออกสอบ: == vs === และ Operator Precedence</span>
          <ul>
            <li><code>==</code> (Type-converting): แปลงชนิดก่อนเทียบ <code>"1" == 1</code> → <code>true</code></li>
            <li><code>===</code> (Strict equality): ต้องตรงทั้ง <strong>ค่าและชนิดข้อมูล</strong> <code>"1" === 1</code> → <code>false</code></li>
            <li><strong>ลำดับความสำคัญ (Precedence):</strong> <code>()</code> → <code>x++</code> → <code>!</code> / unary <code>-</code> → <code>**</code> → <code>* / %</code> → <code>+ -</code> → <code>&lt; &gt;</code> → <code>== ===</code> → <code>&amp;&amp;</code> → <code>||</code> → <code>=</code></li>
          </ul>
        </div>
        <ul>
          <li><strong>Decision:</strong> <code>if / else if / else</code>, <strong>Ternary</strong> <code>cond ? a : b</code>, และ <code>switch</code> (อย่าลืม <code>break;</code> ไม่งั้นไหลลง case ถัดไป)</li>
          <li><strong>Loops:</strong>
            <ul>
              <li><code>while</code> (เช็กก่อนทำ — อาจรัน 0 รอบ) vs <code>do { ... } while (cond);</code> (ทำก่อนเช็ก — <strong>รันอย่างน้อย 1 รอบเสมอ</strong>)</li>
              <li><code>for</code>, <code>for (var prop in obj)</code> (วนอ่าน key ของ Object)</li>
              <li><strong>Labeled <code>break</code> / <code>continue</code>:</strong> ใช้กระโดดออกจาก Loop นอกสุดได้ เช่น <code>continue myOuterLoop;</code></li>
              <li><strong>Counter-controlled</strong> (รู้จำนวนรอบชัดเจน) vs <strong>Sentinel-controlled</strong> (วนจนกว่าจะเจอค่าหยุด)</li>
            </ul>
          </li>
        </ul>
      </div>
    `
  },
  {
    id: "lec6",
    group: "บทที่ 5–6: JavaScript, OOP & DOM",
    badge: "Lec 6",
    shortTitle: "JS Functions, OOP & DOM",
    title: "Lecture 6: Functions, Closures, OOP และ Document Object Model (DOM)",
    summary: "ฟังก์ชันหลายรูปแบบ (Arrow, First-Class, Higher-Order, Callback), Scope & Closures, Class/Inheritance, โครงสร้าง DOM Tree และการจัดการ Events",
    html: `
      <div class="card">
        <h3>1. Functions, Scope &amp; Closures</h3>
        <ul>
          <li><strong>Default Parameter:</strong> <code>function show(from, text="no message")</code></li>
          <li><strong>Arrow Function:</strong> <code>let sum = (a, b) =&gt; a + b;</code> (ถ้ามีหลายบรรทัดต้องใส่ <code>{ return ...; }</code>)</li>
          <li><strong>First-Class &amp; Higher-Order Functions:</strong> ฟังก์ชันใน JS เก็บในตัวแปร/Array, ส่งเป็น Argument (เช่น <code>.map()</code>, <code>.filter()</code>), และ Return ออกจากฟังก์ชันอื่นได้</li>
          <li><strong>Callback Function:</strong> ฟังก์ชันที่ส่งเข้าไปให้ทำงานทีหลัง เช่น <code>setTimeout(greet, 2000)</code> (ส่งชื่อ <code>greet</code> <strong>ห้ามใส่ <code>()</code></strong>)</li>
          <li><strong>Scope &amp; Shadowing:</strong> Global vs Function/Local vs Block (<code>let</code>/<code>const</code>) vs Module (<code>&lt;script type="module"&gt;</code>); ถ้าชื่อซ้ำกัน ตัวแปร <strong>Local ชนะ Global</strong></li>
          <li><strong>Closure:</strong> ฟังก์ชันลูกที่ยังจำและเข้าถึงตัวแปรของฟังก์ชันแม่ได้ แม้ฟังก์ชันแม่จะ return จบไปแล้ว</li>
        </ul>
        <pre><code>function displayFullname(name) {
  return () =&gt; console.log(name); // Closure จำค่า name ไว้ได้
}
const printFn = displayFullname("Wudhichart");
printFn(); // พิมพ์ Wudhichart</code></pre>
      </div>

      <div class="card">
        <h3>2. Object-Oriented Programming (OOP) ใน JS</h3>
        <ul>
          <li>สร้างแม่แบบด้วย <code>class</code>, มี <code>constructor(...)</code> ทำงานอัตโนมัติเมื่อสร้างด้วย <code>new</code></li>
          <li><strong>กฎลำดับ:</strong> ต้องประกาศ <code>class</code> ก่อนจึงจะ <code>new</code> หรือ <code>extends</code> ได้</li>
          <li><strong>Inheritance:</strong> ใช้ <code>extends</code> สืบทอดคลาสแม่ และต้องเรียก <code>super(...)</code> เป็นบรรทัดแรกใน constructor ของคลาสลูก</li>
          <li>JS Object เพิ่ม property/method ใหม่ตอนรันได้ (Dynamic) แต่ถ้าเรียก method ที่ยังไม่นิยามจะเกิด Error</li>
        </ul>
        <pre><code>class UnivInstructor extends Instructor {
  constructor(first, last, subjects, university) {
    super(first, last, subjects); // เรียก constructor แม่ก่อนเสมอ
    this.university = university;
  }
}</code></pre>
      </div>

      <div class="card">
        <h3>3. Document Object Model (DOM) &amp; Events</h3>
        <p><strong>DOM</strong> คือโครงสร้างต้นไม้ (Tree) ที่แทนเอกสาร HTML โดยทุกอย่างเป็น <strong>Node</strong> (Document, Element, Text, Attribute, Comment)</p>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Method / Property</th><th>หน้าที่</th></tr></thead>
            <tbody>
              <tr><td><code>document.getElementById("id")</code></td><td>ดึง Element ตาม ID</td></tr>
              <tr><td><code>document.querySelector(".cls")</code></td><td>ดึง Element <strong>ตัวแรก</strong> ที่ตรง CSS Selector</td></tr>
              <tr><td><code>document.querySelectorAll(".cls")</code></td><td>ดึง <strong>ทุก Element</strong> เป็น Static NodeList</td></tr>
              <tr><td><code>element.innerHTML</code> / <code>textContent</code></td><td>อ่าน/แก้ HTML ภายใน หรือข้อความล้วนภายใน</td></tr>
              <tr><td><code>createElement()</code> + <code>appendChild()</code></td><td>สร้าง Element ใหม่แล้วต่อเข้ากับตัวแม่</td></tr>
              <tr><td><code>parent.removeChild(child)</code></td><td>ลบ Element ลูกออก (เรียกจากตัวแม่)</td></tr>
              <tr><td><code>el.setAttribute("class", "colors")</code></td><td>กำหนด Attribute ให้ Element</td></tr>
            </tbody>
          </table>
        </div>
        <div class="callout callout-tip">
          <span class="callout-title">💡 การผูก Event มี 2 วิธี</span>
          1) ใส่ใน HTML: <code>&lt;button onclick="sum()"&gt;</code><br>
          2) ใช้ JS: <code>btn.addEventListener("click", myClick);</code> (<strong>สังเกต: ไม่มีคำว่า <code>on</code> นำหน้า!</strong>)
        </div>
      </div>
    `
  },
  {
    id: "es",
    group: "บทที่ 5–6: JavaScript, OOP & DOM",
    badge: "ES6–26",
    shortTitle: "ECMAScript Versions (ES6–ES2026)",
    title: "ECMAScript Version: วิวัฒนาการ JavaScript ตั้งแต่ ES6 ถึง ES2026",
    summary: "มาตรฐาน ECMAScript และฟีเจอร์สำคัญแต่ละเวอร์ชัน: Promises, Template Literals, Spread/Destructuring, Map vs WeakMap, Async/Await, for-await-of, Optional Chaining/Nullish, Logical Assignment, toSorted/toReversed, Set Methods และฟีเจอร์ใหม่ ES2025–ES2026",
    html: `
      <div class="card">
        <h3>1. ECMAScript คืออะไร?</h3>
        <p><strong>ECMAScript (ES)</strong> เป็นภาษามาตรฐานที่ดูแลโดยองค์กร <strong>Ecma International</strong> โดย <strong>JavaScript</strong> คือการนำไปใช้งานจริง (Implementation) ที่นิยมที่สุด</p>
        <ul>
          <li><strong>ES1 (1997) → ES3 (1999) → ES4 (ถูกยกเลิก/Abandoned) → ES5 (2009) → ES5.1 (2011)</strong></li>
          <li><strong>จุดเปลี่ยนสำคัญคือ ES6 (ES2015, มิ.ย. 2015):</strong> จากนั้นจึงออกเวอร์ชันใหม่ทุกปี (ES7/ES2016 → ES17/ES2026)</li>
        </ul>
      </div>

      <div class="card">
        <h3>2. ES6 (ES2015): Promises, Template Literals, Spread, Destructuring &amp; Map/WeakMap</h3>
        <ul>
          <li><strong>Promise:</strong> ตัวเชื่อมระหว่าง <em>Producing code</em> (งานที่ใช้เวลา เช่น โหลด DB) กับ <em>Consuming code</em> มี 3 สถานะ: <code>pending</code> → <code>fulfilled</code> (<code>resolve(value)</code>) หรือ <code>rejected</code> (<code>reject(error)</code>) ใช้งานคู่กับ <code>.then()</code>, <code>.catch()</code>, <code>.finally()</code></li>
          <li><strong>Template Literals:</strong> ใช้ Backtick (<code>&#96;...&#96;</code>) แทรกตัวแปรด้วย <code>\${variable}</code> และรองรับ <strong>Tagged Templates</strong> (<code>tag&#96;Hello&#96;</code> รับพารามิเตอร์ <code>literals</code> และ <code>...substitutions</code>)</li>
          <li><strong>Spread (<code>...</code>) &amp; Rest Parameter (<code>...args</code>):</strong>
            <ul>
              <li>Spread กระจายค่า Array/Object/String: <code>const c = [...a];</code> หรือ <code>[..."Hello"]</code></li>
              <li>Rest รับ Argument ไม่จำกัดจำนวนในฟังก์ชัน: <code>function findMax(...args)</code></li>
            </ul>
          </li>
          <li><strong>Destructuring:</strong> แยกค่าจาก Array <code>let [one, two] = arr;</code> หรือ Object <code>let { firstName: name, age } = person;</code></li>
          <li><strong><code>for...of</code> loop:</strong> วนลูป Iterable (เช่น Array) และใช้ <code>break</code>, <code>continue</code>, <code>return</code> ได้ (ต่างจาก <code>forEach()</code> ที่ทำไม่ได้)</li>
          <li><strong>String/Array/Object ใหม่:</strong> <code>'Hello'.repeat(3)</code>, <code>Object.is()</code>, <code>Array.find()</code> (คืนค่าตัวแรกที่ผ่านเงื่อนไข), <code>Array.findIndex()</code></li>
        </ul>
        <div class="callout callout-exam">
          <span class="callout-title">🔥 ตารางเปรียบเทียบ Map vs WeakMap (ออกสอบบ่อย!)</span>
          <div class="table-wrap">
            <table>
              <thead><tr><th>หัวข้อ</th><th>Map</th><th>WeakMap</th></tr></thead>
              <tbody>
                <tr><td>ชนิดของ Key</td><td>ค่าอะไรก็ได้ (Any value)</td><td><strong>Object เท่านั้น</strong> (ES2023 เพิ่ม <code>Symbol</code> ได้)</td></tr>
                <tr><td>Garbage Collection</td><td>ไม่คืนหน่วยความจำอัตโนมัติ</td><td><strong>คืนหน่วยความจำได้ (Avoid memory leaks)</strong> เหมาะผูกกับ DOM node</td></tr>
                <tr><td>การวนลูป &amp; <code>.size</code></td><td>มี <code>keys()</code>, <code>values()</code>, <code>entries()</code> และมี <code>.size</code></td><td>ไม่มี (ไม่ Enumerable) และไม่มี <code>.size</code></td></tr>
                <tr><td>ความเร็ว</td><td>Fast</td><td>Slow</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="card">
        <h3>3. ES2016 – ES2019: Async/Await, for-await-of &amp; Array/Object/String</h3>
        <ul>
          <li><strong>ES2016:</strong> <code>Array.includes(val)</code> (คืน Boolean ต่างจาก <code>indexOf()</code> ที่คืน <code>-1</code>) และ Exponentiation (<code>**</code>)</li>
          <li><strong>ES2017:</strong>
            <ul>
              <li><code>padStart(len, str)</code> / <code>padEnd(len, str)</code> เช่น <code>"World".padStart(10, "Hello")</code> → <code>"HelloWorld"</code></li>
              <li><code>Object.values()</code>, <code>Object.entries()</code>, <code>Object.getOwnPropertyDescriptors()</code>, Trailing commas</li>
              <li><strong><code>async</code> / <code>await</code>:</strong> ฟังก์ชันที่ใส่ <code>async</code> จะคืนค่าเป็น <strong>Promise เสมอ</strong> ส่วน <code>await</code> ใช้รอจน Promise ทำงานเสร็จ</li>
            </ul>
          </li>
          <li><strong>ES2018:</strong> Object Rest/Spread (<code>const { firstName, ...other } = person;</code>) และ <strong><code>for-await-of</code></strong> สำหรับวนอ่าน Async Iterable ตามลำดับ</li>
          <li><strong>ES2019:</strong> <code>array.flat(depth)</code> (ยุบ Array ซ้อนชั้น), <code>array.flatMap()</code> (<code>map</code> + <code>flat</code>), <code>Object.fromEntries()</code> (แปลง entries กลับเป็น Object ใหม่) และ <code>trimStart()</code> / <code>trimEnd()</code></li>
        </ul>
      </div>

      <div class="card">
        <h3>4. ES2020 – ES2023: ??, ?., Logical Assignment &amp; Copy Methods</h3>
        <ul>
          <li><strong>ES2020:</strong>
            <ul>
              <li><code>BigInt</code> (เลขจำนวนเต็มใหญ่ไม่จำกัดจนกว่าจะเต็ม Memory)</li>
              <li><strong>Nullish Coalescing (<code>??</code>):</strong> ใช้ค่าสำรองเฉพาะเมื่อฝั่งซ้ายเป็น <code>null</code> หรือ <code>undefined</code> เท่านั้น</li>
              <li><strong>Optional Chaining (<code>?.</code>):</strong> เข้าถึง Property/Array อย่างปลอดภัย เช่น <code>obj?.prop?.val</code> หรือ <code>cars?.[3]</code> (ถ้าเป็น <code>null</code>/<code>undefined</code> จะได้ <code>undefined</code> แทนที่จะพังด้วย <code>TypeError</code>)</li>
              <li><code>String.matchAll(regex)</code></li>
            </ul>
          </li>
          <li><strong>ES2021:</strong> Numeric Separator (<code>1000_000_000</code>), <code>str.replaceAll()</code>, และ <strong>Logical Assignment:</strong>
            <ul>
              <li><code>x &amp;&amp;= z</code> (กำหนดค่า <code>z</code> เมื่อ <code>x</code> เป็น <em>truthy</em>)</li>
              <li><code>x ||= z</code> (กำหนดค่า <code>z</code> เมื่อ <code>x</code> เป็น <em>falsy</em>)</li>
              <li><code>x ??= z</code> (กำหนดค่า <code>z</code> เมื่อ <code>x</code> เป็น <em>nullish</em> คือ <code>null</code>/<code>undefined</code>)</li>
            </ul>
          </li>
          <li><strong>ES2022:</strong> <code>.at(index)</code> ใช้ได้กับ Array และ String, <code>Object.hasOwn(obj, key)</code>, <code>new Error('msg', { cause: err })</code>, และ Top-level <code>await</code> ใน Modules</li>
          <li><strong>ES2023:</strong> <code>findLast()</code> / <code>findLastIndex()</code>, ใช้ <code>Symbol</code> เป็น Key ใน <code>WeakMap</code>, และ <strong>Change Array by Copy</strong> (คืน Array ใหม่ไม่แก้ตัวเดิม): <code>toReversed()</code>, <code>toSorted()</code>, <code>toSpliced()</code>, <code>with(index, val)</code></li>
        </ul>
      </div>

      <div class="card">
        <h3>5. ES2024 – ES2026: Modern &amp; Upcoming Features</h3>
        <ul>
          <li><strong>ES2024:</strong> <code>str.toWellFormed()</code> (แก้ Unicode ไม่สมบูรณ์), <code>Atomics.waitSync()</code> (ซิงค์ SharedArrayBuffer), Top-level <code>await</code>, และ Proposals อย่าง Pipeline Operator (<code>|&gt;</code>, Stage 1), Records <code>#{}</code> &amp; Tuples <code>#[]</code>, Decorators <code>@log</code> (Stage 2), <strong>Temporal API</strong> (Stage 3 — แก้ปัญหา <code>Date</code> รองรับ Time Zone และปฏิทินอื่น)</li>
          <li><strong>ES2025:</strong>
            <ul>
              <li><strong>Import Attributes (JSON Modules):</strong> <code>import cfg from './config.json' with { type: 'json' };</code></li>
              <li><strong>Iterator Helpers:</strong> <code>Iterator.from([...]).filter(...).map(...).take(2).toArray()</code> (ทำงานแบบ Lazy ไม่สร้าง Array กลางคัน)</li>
              <li><strong>Set Methods:</strong> <code>A.union(B)</code>, <code>intersection()</code>, <code>difference()</code>, <code>symmetricDifference()</code>, <code>isSubsetOf()</code>, <code>isDisjointFrom()</code></li>
              <li><code>RegExp.escape()</code>, Inline modifiers <code>/a(?i:b)c/</code>, <code>Promise.try()</code>, <code>Float16Array</code></li>
            </ul>
          </li>
          <li><strong>ES2026:</strong>
            <ul>
              <li><code>Math.sumPrecise(numbers)</code>: บวกเลขทศนิยม/เลขใหญ่โดยไม่เสียความแม่นยำ (เช่น <code>[1e16, 1, -1e16]</code> ได้ <code>1</code> ไม่ใช่ <code>0</code>)</li>
              <li><code>Error.isError(err)</code>: เช็ก Error ข้าม Realm (เช่นจาก <code>&lt;iframe&gt;</code> หรือ Web Worker) ที่ <code>instanceof Error</code> มักได้ <code>false</code></li>
              <li><code>Array.fromAsync()</code>, <code>Map.getOrInsert(key, defaultVal)</code> (ทำ Upsert ในบรรทัดเดียว)</li>
              <li><code>JSON.rawJSON("9007199254740993")</code>: รักษาเลข 64-bit ID ไม่ให้ถูกปัดเศษ</li>
              <li><code>Uint8Array</code> รองรับ <code>.toBase64()</code>, <code>.toHex()</code>, <code>Uint8Array.fromBase64()</code>, <code>.fromHex()</code></li>
            </ul>
          </li>
        </ul>
      </div>
    `
  },
  {
    id: "lec9",
    group: "บทที่ 9–11: Node.js & Express",
    badge: "Lec 9",
    shortTitle: "Node.js Part I (Modules & HTTP)",
    title: "Lecture 9: Node.js Part I — Runtime, Modules และ HTTP Server",
    summary: "การทำงานแบบ Single-Thread Non-blocking Event Loop, Global Objects, Custom Modules (module.exports/require), Built-in Modules (path, url, fs, http) และสร้าง Server เอง",
    html: `
      <div class="card">
        <h3>1. Node.js คืออะไร และเหมาะกับงานแบบไหน?</h3>
        <p><strong>Node.js</strong> คือ Asynchronous JavaScript Runtime ที่รันบน <strong>Chrome V8 Engine</strong> ฝั่ง Server</p>
        <div class="callout callout-exam">
          <span class="callout-title">🔥 จุดต่างจาก Browser &amp; จุดแข็ง/จุดอ่อนของ Node.js</span>
          <ul>
            <li><strong>ไม่มีใน Node.js:</strong> ไม่มี DOM, ไม่มี <code>document</code>, ไม่มี <code>window</code>, ไม่มี Cookies ในตัว</li>
            <li><strong>สถาปัตยกรรม:</strong> <strong>Single-Thread Event Loop (Non-blocking I/O)</strong> — Thread หลักรับ Request แล้วโยนงาน I/O (อ่านไฟล์/DB) ไปทำเบื้องหลัง โดยไม่รอให้เสร็จ สามารถรับ Request ถัดไปได้ทันที</li>
            <li><strong>เหมาะมากกับ:</strong> งาน <strong>Data/I/O-intensive</strong>, Real-time apps, JSON APIs</li>
            <li><strong>ไม่เหมาะกับ:</strong> งาน <strong>Computation-intensive</strong> (คำนวณ CPU หนักๆ เพราะจะบล็อก Thread หลัก)</li>
          </ul>
        </div>
        <p><strong>Global Objects ที่ใช้ได้ทันทีไม่ต้อง require:</strong> <code>__dirname</code> (path โฟลเดอร์ปัจจุบัน), <code>__filename</code> (path พร้อมชื่อไฟล์), <code>console.log()</code>, <code>process</code>, <code>module</code>, <code>exports</code>, <code>require()</code></p>
      </div>

      <div class="card">
        <h3>2. Custom Modules &amp; Built-in Modules</h3>
        <p>ทุกไฟล์ <code>.js</code> ใน Node เป็น <strong>Module แยกอิสระ</strong> ตัวแปรข้างในเป็น Private ถ้าจะแบ่งให้ไฟล์อื่นใช้ต้อง Export:</p>
        <pre><code>// hello.js (Export)
module.exports.sayHi = sayHello;
// หรือ module.exports = "Hello World!";

// app.js (Import)
const eng = require("./hello"); // ไม่ต้องใส่ .js
eng.sayHi();</code></pre>
        <ul>
          <li><strong><code>path</code>:</strong> จัดการ Path ข้าม OS (Windows <code>\</code> vs Mac/Linux <code>/</code>) → <code>path.join(__dirname, 'test.js')</code>, <code>path.extname()</code>, <code>path.parse()</code></li>
          <li><strong><code>url</code>:</strong> แยกส่วนประกอบ URL ด้วย <code>const u = new URL('https://...')</code> → อ่าน <code>u.pathname</code>, <code>u.searchParams.get('time')</code></li>
          <li><strong><code>fs</code> (File System):</strong>
            <ul>
              <li><code>fs.readFile()</code> (Async — ลำดับการเสร็จไม่แน่นอน) vs <code>fs.readFileSync()</code> (Sync — บล็อกรอจนเสร็จ)</li>
              <li><code>fs.writeFile()</code>, <code>fs.appendFile()</code>, <code>fs.unlink()</code> (ลบไฟล์), <code>fs.rename()</code></li>
              <li>การซ้อน Callback เพื่อบังคับลำดับจะเกิด <strong>Callback Hell</strong> (ควรแก้ด้วย <strong>Promise</strong> หรือ <strong>Async/Await</strong>)</li>
            </ul>
          </li>
        </ul>
      </div>

      <div class="card">
        <h3>3. สร้าง Web Server &amp; Routing ด้วย <code>http</code></h3>
        <pre><code>const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) =&gt; {
  if (req.url === "/") {
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/plain");
    res.write("Greeting");
    res.end();
  } else if (req.url === "/bbq") {
    fs.readFile("./bbq.html", (err, data) =&gt; {
      res.statusCode = 200;
      res.setHeader("Content-Type", "text/html");
      res.write(data);
      res.end();
    });
  } else {
    res.statusCode = 404;
    res.end("Invalid requested :(");
  }
});

server.listen(8081, () =&gt; console.log("Listening on port 8081"));</code></pre>
        <p><em>เกร็ดน่ารู้:</em> เวลาเปิด <code>http://localhost:8081</code> ใน Browser จะยิงมา 2 Request คือ <code>/</code> และ <code>/favicon.ico</code></p>
      </div>
    `
  },
  {
    id: "lec10",
    group: "บทที่ 9–11: Node.js & Express",
    badge: "Lec 10",
    shortTitle: "Node.js Part II (Express & Forms)",
    title: "Lecture 10: Express Framework, Routing และ Form Handling",
    summary: "การตั้งโปรเจกต์ Express ด้วย npm, nodemon, การทำ Routing ด้วย express.Router(), การเสิร์ฟ Static Files และรับข้อมูลจากฟอร์ม GET vs POST",
    html: `
      <div class="card">
        <h3>1. Express Framework &amp; การตั้งโปรเจกต์</h3>
        <p><strong>Express</strong> เป็น Web Framework ของ Node.js ที่ช่วยจัดการ Routing, สร้าง API และทำงานร่วมกับ Template Engines (เช่น Pug, EJS)</p>
        <ol>
          <li><code>npm init</code> → สร้าง <code>package.json</code> (เก็บ metadata, dependencies, scripts)</li>
          <li><code>npm install express</code> → ติดตั้ง Express ลง <code>node_modules/</code></li>
          <li><code>npm install nodemon</code> → รีสตาร์ท Server อัตโนมัติเมื่อแก้โค้ด (ตั้ง <code>"start": "nodemon app.js"</code> ใน <code>package.json</code> แล้วรัน <code>npm start</code>)</li>
        </ol>
      </div>

      <div class="card">
        <h3>2. Routing, 404 Handler และ Static Files</h3>
        <pre><code>const express = require('express');
const path = require('path');
const app = express();
const router = express.Router();

// 1. เสิร์ฟไฟล์ Static (CSS/รูปภาพ) จากโฟลเดอร์ public
app.use('/', express.static(path.join(__dirname, 'public')));
// เวลาเรียกใน HTML ให้ตัดคำว่า public ออก เช่น href="/mystyle.css"

app.use(router);

// 2. กำหนด Routes
router.get('/shabu', (req, res) =&gt; {
  res.sendFile(path.join(__dirname, 'html', 'shabu.html'));
});

// 3. Modular Routes (แยก prefix)
// app.use("/product", router1); -&gt; /product/add

// 4. 404 Catch-all (ต้องวางไว้ล่างสุดหลังทุก Route!)
router.use((req, res, next) =&gt; {
  res.status(404).send("Invalid Path");
});</code></pre>
      </div>

      <div class="card">
        <h3>3. การรับข้อมูลจาก Form: GET vs POST ใน Express</h3>
        <div class="callout callout-exam">
          <span class="callout-title">🔥 จุดออกสอบสำคัญมาก: อ่านค่าจาก req.query vs req.body</span>
          <div class="table-wrap">
            <table>
              <thead><tr><th>หัวข้อ</th><th>GET Form</th><th>POST Form</th></tr></thead>
              <tbody>
                <tr><td>HTML <code>&lt;form&gt;</code></td><td><code>action="/form-get" method="GET"</code></td><td><code>action="/form-post" method="POST"</code></td></tr>
                <tr><td>ตำแหน่งข้อมูล</td><td>ต่อท้าย URL (<code>?fname=John&amp;lname=Doe</code>)</td><td>ซ่อนใน HTTP Request Body</td></tr>
                <tr><td>Middleware เสริม</td><td>ไม่ต้องใช้</td><td><strong>ต้องใส่:</strong> <code>express.json()</code> และ <code>express.urlencoded({ extended: true })</code></td></tr>
                <tr><td>ตัวแปรอ่านค่าใน Express</td><td><strong><code>req.query.fname</code></strong></td><td><strong><code>req.body.fname</code></strong></td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <pre><code>// Middleware สำหรับ POST (Express 4.16+)
router.use(express.json());
router.use(express.urlencoded({ extended: true }));

router.post("/form-post", (req, res) =&gt; {
  const { fname, lname } = req.body;
  res.send(\`Submitted by \${fname} \${lname}\`);
});</code></pre>
      </div>
    `
  },
  {
    id: "lec11",
    group: "บทที่ 9–11: Node.js & Express",
    badge: "Lec 11",
    shortTitle: "Node.js Part III (Cookies, Session, DB)",
    title: "Lecture 11: Environment Variables, Cookies, Sessions และ MySQL",
    summary: "การซ่อนค่าตั้งค่าใน .env (dotenv), การเก็บสถานะผู้ใช้ด้วย Cookies vs Session (cookie-parser, express-session) และการต่อ MySQL ด้วย mysql2",
    html: `
      <div class="card">
        <h3>1. Environment Variables (<code>.env</code> &amp; <code>dotenv</code>)</h3>
        <p>เก็บค่าตั้งค่า (เช่น <code>PORT</code>, <code>DB_HOST</code>, <code>SESSION_SECRET</code>) แยกออกจากโค้ด เพื่อเปลี่ยนเครื่องหรือขึ้น Cloud ได้โดยไม่ต้องแก้โค้ด</p>
        <pre><code>// ไฟล์ .env (วางไว้ที่ Root ของโปรเจกต์)
PORT=3000
MYSQL_HOST=localhost

// ใน app.js
const dotenv = require("dotenv");
dotenv.config();
app.listen(process.env.PORT);</code></pre>
      </div>

      <div class="card">
        <h3>2. HTTP Statelessness: Cookies vs Sessions</h3>
        <p>โปรโตคอล <strong>HTTP เป็น Stateless</strong> (จำ Request ก่อนหน้าไม่ได้) จึงต้องใช้ Cookies หรือ Session มาช่วยจำสถานะผู้ใช้:</p>
        <div class="table-wrap">
          <table>
            <thead><tr><th>หัวข้อ</th><th>Cookies (<code>cookie-parser</code>)</th><th>Session (<code>express-session</code>)</th></tr></thead>
            <tbody>
              <tr><td>ที่เก็บข้อมูล</td><td><strong>ฝั่ง Client (Browser)</strong> — Client อ่าน/แก้ได้</td><td><strong>ฝั่ง Server</strong> — ปลอดภัยจาก Client</td></tr>
              <tr><td>การใช้งานหลัก</td><td>Session management, Personalization, Tracking</td><td>เก็บข้อมูลสถานะของทุกหน้าในเว็บแอปเดียว</td></tr>
              <tr><td>คำสั่งสำคัญ</td><td><code>res.cookie(name, val, { maxAge: 360000 })</code><br><code>req.cookies["name"]</code><br><code>res.clearCookie("name")</code></td><td><code>req.session.numviews</code> (อ่าน/เขียนผ่าน <code>req.session</code>)</td></tr>
            </tbody>
          </table>
        </div>
        <div class="callout callout-warn">
          <span class="callout-title">⚠️ ข้อควรระวังในการสอบ (express-session)</span>
          ตัวเก็บข้อมูลเริ่มต้นของ <code>express-session</code> คือ <strong><code>MemoryStore</code></strong> ซึ่ง <strong>ไม่เหมาะกับ Production</strong> (ใช้สำหรับ Debug/Dev เท่านั้น) ส่วน option <code>resave: false</code> จะบันทึกเฉพาะเมื่อ session ถูกแก้ไข และ <code>saveUninitialized: true</code> จะสร้าง session ให้ทุกผู้ใช้
        </div>
      </div>

      <div class="card">
        <h3>3. เชื่อมต่อ MySQL Database ด้วย <code>mysql2</code></h3>
        <ol>
          <li>เตรียม Database และสร้าง User/Privileges ใน <strong>MySQL Workbench</strong> (Server → Users and Privileges)</li>
          <li>ติดตั้ง <code>npm install mysql2</code> (รองรับ Promise และ <code>async/await</code>)</li>
          <li>เชื่อมต่อและ Query:
            <ul>
              <li>สำหรับ <code>SELECT</code>: <code>results</code> จะเป็น Array ของแถวข้อมูล</li>
              <li>สำหรับ <code>INSERT/UPDATE/DELETE</code>: ใช้ <code>results.affectedRows</code> ดูจำนวนแถวที่เปลี่ยนแปลง</li>
            </ul>
          </li>
        </ol>
        <pre><code>const mysql = require('mysql2');
const connection = mysql.createConnection({
  host: process.env.MYSQL_HOST,
  user: process.env.MYSQL_USERNAME,
  password: process.env.MYSQL_PASSWORD,
  database: process.env.MYSQL_DATABASE
});
connection.connect((err) =&gt; { if (err) throw err; });

router.get("/cis-courses", (req, res) =&gt; {
  connection.query("SELECT * FROM Course WHERE dept_code='CIS'", (err, results) =&gt; {
    if (err) throw err;
    res.send(results);
  });
});</code></pre>
      </div>
    `
  },
  {
    id: "lec12",
    group: "บทที่ 12–13: Web Services & Security",
    badge: "Lec 12",
    shortTitle: "Web Services, JSON & REST",
    title: "Lecture 12: Web Services, JSON, REST Architecture และ Fetch/XHR",
    summary: "System Tiers, HTTP Request/Response, Cookies vs localStorage vs sessionStorage, JSON, Web Services vs API, 6 ข้อจำกัดของ REST และ XMLHttpRequest/Fetch",
    html: `
      <div class="card">
        <h3>1. System Tiers &amp; HTTP Overview</h3>
        <ul>
          <li><strong>3 Logical Layers:</strong> Presentation (UI) + Application/Business Logic + Resource Management (Database)</li>
          <li><strong>Physical Tiers:</strong> 1-Tier (รวมในเครื่องเดียว), 2-Tier (Client-Server), 3-Tier (แยก Front-end / Middleware / Back-end), N-Tier (กระจาย App Server หลายชั้น)</li>
          <li><strong>HTTP Request (3 ส่วน):</strong> Request Line (<code>GET / HTTP/1.1</code>) + Headers (<code>Host</code>, <code>Accept</code>, <code>Content-Type</code>, <code>Authorization</code>) + Body</li>
          <li><strong>HTTP Response (3 ส่วน):</strong> Status Line (<code>200 OK</code>, <code>404 Not Found</code>, <code>500 Internal Server Error</code>) + Headers + Body</li>
          <li><strong>HTML vs XML:</strong> HTML มี Tag ตายตัวเพื่อ <em>แสดงผล</em> ส่วน XML <strong>ไม่มี Tag ตายตัว</strong> ใช้ <em>แลกเปลี่ยนข้อมูล</em> ข้ามระบบ (มี XML Schema กำหนดชนิดข้อมูล)</li>
        </ul>
      </div>

      <div class="card">
        <h3>2. Client-Side Storage: Cookies vs <code>localStorage</code> vs <code>sessionStorage</code></h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>คุณสมบัติ</th><th>Cookies</th><th>localStorage</th><th>sessionStorage</th></tr></thead>
            <tbody>
              <tr><td>ความจุสูงสุด</td><td>~<strong>4 KB</strong></td><td>อย่างน้อย <strong>5 MB</strong></td><td>อย่างน้อย <strong>5 MB</strong></td></tr>
              <tr><td>ใครอ่านได้บ้าง</td><td>ทั้ง Client (JS) และ Server (HTTP)</td><td>ฝั่ง Client (JS) เท่านั้น</td><td>ฝั่ง Client (JS) เท่านั้น</td></tr>
              <tr><td>ส่งไป Server อัตโนมัติไหม</td><td><strong>ส่งไปทุก Request</strong> ในโดเมนเดียวกัน</td><td>ไม่ส่งอัตโนมัติ</td><td>ไม่ส่งอัตโนมัติ</td></tr>
              <tr><td>อายุข้อมูล</td><td>ตั้งวันหมดอายุได้</td><td>อยู่ถาวรจนกว่าจะสั่งลบ</td><td>หายทันทีเมื่อ <strong>ปิด Tab</strong> (Refresh ยังอยู่)</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h3>3. JSON, Web Services vs API และ REST 6 Constraints</h3>
        <ul>
          <li><strong>JSON:</strong> <code>JSON.stringify(obj)</code> (แปลง Object → String), <code>JSON.parse(str)</code> (String → Object)<br>
            <em>ข้อแตกต่างจาก JS Object Literal:</em> JSON เป็น String, <strong>ไม่มี function/method</strong>, และชื่อ Property <strong>ต้องใส่ <code>"..."</code> เสมอ</strong> (6 ชนิดข้อมูล: Number, String, Boolean, Array, Object, <code>null</code>)</li>
          <li><strong>Web Services vs API (ออกสอบบ่อย!):</strong> <strong>"Web Service ทุกตัวเป็น API แต่ไม่ใช่ทุก API ที่เป็น Web Service"</strong> เพราะ Web Service <strong>ต้องทำงานผ่าน Network</strong> (เช่น HTTP) เสมอ ส่วน API แค่เป็นตัวกลางเชื่อมโปรแกรมโดยไม่ต้องมี Network ก็ได้</li>
        </ul>
        <h4>6 ข้อจำกัดของ REST Architecture</h4>
        <ol>
          <li><strong>Client/Server:</strong> แยก UI ออกจาก Data Storage เพื่อขยายระบบอิสระต่อกัน</li>
          <li><strong>Stateless:</strong> Server ไม่เก็บ Session/ประวัติของ Client — ทุก Request ต้องส่งข้อมูลที่จำเป็นมาครบ</li>
          <li><strong>Cacheable:</strong> ระบุได้ว่า Response แคชได้หรือไม่ เพื่อลดภาระ Server</li>
          <li><strong>Uniform Interface:</strong> ใช้ URI 1 ตัวต่อ 1 Resource (ตั้งชื่อด้วย <strong>คำนาม</strong> ไม่ใช่คำกริยา) + HTTP Methods มาตรฐาน + Self-descriptive + <strong>HATEOAS</strong> (มีลิงก์นำทางใน Response)</li>
          <li><strong>Layered System:</strong> มี Proxy / Load Balancer คั่นกลางได้โดย Client ไม่รู้</li>
          <li><strong>Code-On-Demand (Optional):</strong> Server ส่งโค้ด (เช่น Script) มาให้ Client รันเพิ่มได้</li>
        </ol>
        <div class="callout callout-exam">
          <span class="callout-title">🔥 POST vs PUT ใน REST (ออกสอบประจำ!)</span>
          <ul>
            <li><strong><code>POST</code> (Not Idempotent):</strong> ใช้สร้าง Resource ใหม่ โดยที่ <strong>Server เป็นคนกำหนด URI</strong> ของข้อมูลใหม่</li>
            <li><strong><code>PUT</code> (Idempotent):</strong> ใช้แก้ไข (หรือสร้าง) โดยที่ <strong>Client เป็นคนกำหนด URI</strong> ของข้อมูลเอง</li>
            <li><strong><code>PATCH</code>:</strong> แก้ไขข้อมูลแค่บางส่วน</li>
          </ul>
        </div>
      </div>

      <div class="card">
        <h3>4. เรียก Web Services ด้วย JS: <code>XMLHttpRequest</code> vs <code>fetch</code></h3>
        <ul>
          <li><strong><code>XMLHttpRequest</code> (XHR — แบบเก่า):</strong> มี <code>readyState</code> 5 ค่า: <code>0=UNSENT</code>, <code>1=OPENED</code>, <code>2=HEADERS_RECEIVED</code>, <code>3=LOADING</code>, <code>4=DONE</code></li>
          <li><strong><code>fetch(url)</code> (แบบใหม่ — Promise-based 2 ขั้นตอน):</strong> ขั้นที่ 1 ได้ <code>Response</code> (เช็ก <code>res.ok</code> / <code>res.status</code>), ขั้นที่ 2 แปลง Body ด้วย <code>res.json()</code> หรือ <code>res.text()</code></li>
        </ul>
        <pre><code>fetch(rooturl)
  .then((res) =&gt; res.json())
  .then((data) =&gt; console.log(data))
  .catch((err) =&gt; console.log(err));</code></pre>
      </div>
    `
  },
  {
    id: "lec13",
    group: "บทที่ 12–13: Web Services & Security",
    badge: "Lec 13",
    shortTitle: "Node.js REST API, CORS & JWT",
    title: "Lecture 13: สร้าง REST Web Service ด้วย Node.js, CORS, JWT และ Axios",
    summary: "ตาราง CRUD (SQL-HTTP-REST), Parameterized Query, ทดสอบด้วย Postman, การเปิด CORS, การทำ Token Auth ด้วย JWT, ยิง API ด้วย Axios และ Debug ใน VSCode",
    html: `
      <div class="card">
        <h3>1. CRUD Mapping &amp; Parameterized Queries</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Operation</th><th>SQL</th><th>HTTP</th><th>RESTful WS</th></tr></thead>
            <tbody>
              <tr><td><strong>Create</strong></td><td><code>INSERT</code></td><td><code>PUT / POST</code></td><td><code>POST</code></td></tr>
              <tr><td><strong>Read</strong></td><td><code>SELECT</code></td><td><code>GET</code></td><td><code>GET</code></td></tr>
              <tr><td><strong>Update</strong></td><td><code>UPDATE</code></td><td><code>PUT / POST / PATCH</code></td><td><code>PUT</code></td></tr>
              <tr><td><strong>Delete</strong></td><td><code>DELETE</code></td><td><code>DELETE</code></td><td><code>DELETE</code></td></tr>
            </tbody>
          </table>
        </div>
        <p>ใช้เครื่องหมาย <code>?</code> ใน <code>mysql2</code> (เช่น <code>dbConn.query("SELECT * FROM student WHERE STU_ID = ?", [id], cb)</code>) และส่งค่าพารามิเตอร์ URL ด้วย <code>req.params.id</code> ถ้าข้อมูลไม่ครบให้คืน Status <code>400</code></p>
      </div>

      <div class="card">
        <h3>2. Cross-Origin Resource Sharing (CORS)</h3>
        <p>โดยปกติ Browser มี <strong>Same-Origin Policy</strong> ห้ามหน้าเว็บเรียก API ข้าม Origin ถ้าต่างกันแม้แต่อย่างเดียวใน 4 ข้อนี้จะถูกบล็อก: <strong>1) Domain, 2) Subdomain, 3) Port, 4) Protocol</strong></p>
        <pre><code>const cors = require('cors');
// 1. เปิดให้ทุกเว็บเรียกได้ทุก Route
app.use(cors());

// 2. จำกัดเฉพาะ Origin ที่อนุญาต (Whitelist)
app.use(cors({
  origin: ['http://localhost:3100', 'http://localhost:3200'],
  methods: 'GET,POST,PUT,DELETE'
}));</code></pre>
      </div>

      <div class="card">
        <h3>3. JSON Web Token (JWT — RFC 7519)</h3>
        <p><strong>ขั้นตอนการทำงาน:</strong> User Login → Server ตรวจผ่านแล้วสร้าง Token ส่งกลับ → Client เก็บ Token → เวลายิง API ถัดไปให้แนบ Header: <code>Authorization: Bearer &lt;token&gt;</code></p>
        <div class="callout callout-exam">
          <span class="callout-title">🔥 โครงสร้าง 3 ส่วนของ JWT (คั่นด้วยจุด: xxxxx.yyyyy.zzzzz)</span>
          <ol>
            <li><strong>Header:</strong> ประเภท Token (<code>JWT</code>) + อัลกอริทึมเข้ารหัส (เช่น <code>HS256</code>)</li>
            <li><strong>Payload:</strong> เก็บ <strong>Claims</strong> (ข้อมูลผู้ใช้) มี 3 ประเภท: <em>Registered</em> (<code>iss</code>, <code>exp</code>, <code>sub</code>, <code>aud</code>, <code>iat</code>), <em>Public</em>, <em>Private</em></li>
            <li><strong>Signature:</strong> ลายเซ็นที่สร้างจาก Header + Payload + <strong>Secret Key</strong> เพื่อป้องกันการปลอมแปลง</li>
          </ol>
        </div>
        <pre><code>const jwt = require("jsonwebtoken");

// สร้าง Token ตอน Login
const token = jwt.sign({ email, userid }, process.env.SECRET, { expiresIn: "1h" });

// Middleware ตรวจ Token
const authHeader = req.headers.authorization;
const tokenFromClient = authHeader.split(" ")[1];
const decoded = jwt.verify(tokenFromClient, process.env.SECRET);</code></pre>
      </div>

      <div class="card">
        <h3>4. Axios &amp; VSCode Debugging</h3>
        <ul>
          <li><strong><code>axios</code>:</strong> ใช้ได้ทั้งใน Browser และ Node.js แปลง JSON ให้อัตโนมัติ มี Timeout และ CSRF protection → <code>axios.get(url, { params })</code></li>
          <li><strong>Debug Node.js ใน VSCode:</strong> ไปที่แถบ Debug → สร้างไฟล์ <code>launch.json</code> → เลือก Node.js → ตั้ง <code>"program": "\${workspaceFolder}\\server.js"</code> → วาง Breakpoint แล้วรัน</li>
        </ul>
      </div>
    `
  },
  {
    id: "lec14",
    group: "บทที่ 14: React",
    badge: "Lec 14",
    shortTitle: "Introduction to React 1",
    title: "Lecture 14: Introduction to React (Vite, Virtual DOM, Props, State, Lifecycle, Forms)",
    summary: "การสร้างโปรเจกต์ด้วย Vite + SWC, Virtual DOM & Diffing, One-Way Data Binding, JSX, Props vs State, Lifting State Up, 4 ระยะ Lifecycle, Events, Lists & Keys และ Controlled Forms",
    html: `
      <div class="card">
        <h3>1. เริ่มต้นกับ React (Vite + SWC) และแนวคิดหลัก</h3>
        <pre><code>npm create vite@latest mytictactoe -- --template react-swc
npm install
npm run dev</code></pre>
        <ul>
          <li><strong>SWC (Speedy Web Compiler):</strong> คอมไพเลอร์ความเร็วสูงที่เขียนด้วยภาษา <strong>Rust</strong></li>
          <li><strong>Virtual DOM (4 ขั้นตอน):</strong> 1) State/Prop เปลี่ยน → 2) Re-render Virtual DOM ใหม่ใน Memory → 3) <strong>Diffing</strong> เทียบหาจุดต่างกับของเดิม → 4) <strong>Reconciliation</strong> อัปเดตเฉพาะจุดที่เปลี่ยนลง Real DOM</li>
          <li><strong>One-Way Data Binding:</strong> ข้อมูลไหลทางเดียวจาก Parent → Child ทำให้คาดเดาการทำงานง่าย</li>
          <li><strong>SSR vs CSR:</strong> SSR (Server-Side Rendering) ช่วยให้โหลดหน้าแรกเร็วขึ้นและทำงานได้ดีแม้เครื่องผู้ใช้สเปกต่ำ</li>
          <li><strong>JSX:</strong> เขียนแท็กคล้าย HTML ใน JS และแทรกนิพจน์ด้วย <code>{}</code> (เบื้องหลังแปลงเป็น <code>React.createElement(type, props, children)</code>)</li>
        </ul>
      </div>

      <div class="card">
        <h3>2. Components, Props, State &amp; Lifting State Up</h3>
        <div class="callout callout-exam">
          <span class="callout-title">🔥 กฎเหล็ก Props vs State (ออกสอบแน่นอน!)</span>
          <ul>
            <li><strong>Props (Read-Only):</strong> ส่งจาก Parent → Child เท่านั้น <strong>Component ห้ามแก้ไขค่า <code>props</code> ของตัวเองเด็ดขาด!</strong></li>
            <li><strong>State:</strong> ข้อมูลภายในที่เปลี่ยนแปลงได้ของ Component — <strong>ห้ามแก้ <code>this.state</code> ตรงๆ</strong> ต้องใช้ <code>this.setState({ ... })</code> เท่านั้น (ถ้าเป็น Array/Object ให้ก๊อปปี้ก่อน เช่น <code>this.state.squares.slice()</code>)</li>
            <li><strong>Lifting State Up:</strong> เมื่อ Component ลูกหลายตัวต้องแชร์ข้อมูลกัน ให้ <strong>ยก State ขึ้นไปเก็บที่ Parent ร่วมกัน</strong> แล้วส่งค่าและฟังก์ชันจัดการลงมาทาง <code>props</code></li>
          </ul>
        </div>
      </div>

      <div class="card">
        <h3>3. Component Lifecycle (4 ระยะ)</h3>
        <ol>
          <li><strong>Initial Phase:</strong> <code>getDefaultProps()</code>, <code>getInitialState()</code></li>
          <li><strong>Mounting Phase (นำขึ้น DOM):</strong> <code>componentWillMount()</code> (ก่อน render) → <code>componentDidMount()</code> (หลัง render เสร็จ — นิยมเริ่ม <code>setInterval</code> หรือดึง API ตรงนี้)</li>
          <li><strong>Updating Phase:</strong> <code>componentWillReceiveProps()</code>, <code>componentDidUpdate()</code></li>
          <li><strong>Unmounting Phase (ถอดออกจาก DOM):</strong> <code>componentWillUnmount()</code> (ใช้เคลียร์ทรัพยากร เช่น <code>clearInterval(this.triggerID)</code>)</li>
        </ol>
      </div>

      <div class="card">
        <h3>4. Events, Lists &amp; Keys และ Controlled Forms</h3>
        <ul>
          <li><strong>Events ใน React:</strong> ใช้ <strong>camelCase</strong> (<code>onClick={fn}</code>), ห้าม <code>return false</code> ต้องใช้ <code>e.preventDefault()</code>, ใน Class Component ต้อง <code>.bind(this)</code> หรือใช้ Arrow Method</li>
          <li><strong>Lists &amp; Keys:</strong> ใช้ <code>.map()</code> แปลง Array เป็น JSX และต้องใส่ <code>key</code> ที่ไม่ซ้ำกันตรงตัวที่ <code>map()</code> คืนค่าออกมา เพื่อช่วยให้ React รู้ว่าตัวไหนเพิ่ม/ลบ/เปลี่ยน</li>
          <li><strong>Controlled Forms:</strong> ค่าใน Input ถูกคุมโดย State (<code>value={this.state.val}</code> + <code>onChange</code>) และใน React ทั้ง <code>&lt;textarea&gt;</code> และ <code>&lt;select&gt;</code> ต่างใช้ <code>value={...}</code> เหมือนกันหมด!</li>
        </ul>
        <pre><code>// จัดการหลาย Input ด้วย Computed Property Name
handleChange(e) {
  const { name, value } = e.target;
  this.setState({ [name]: value });
}</code></pre>
      </div>
    `
  }
];

const QUIZ_QUESTIONS = [
  {
    topic: "Lec 1: Network & Ports",
    question: "หมายเลข Port มาตรฐานของ HTTP, FTP และ SMTP คือข้อใดตามลำดับ?",
    options: ["80, 21, 25", "80, 23, 25", "443, 21, 22", "8080, 20, 25"],
    answer: 0,
    explanation: "HTTP = 80, FTP = 21, Telnet = 23, SMTP = 25"
  },
  {
    topic: "Lec 1: HTML Rules",
    question: "ข้อใดกล่าวถูกต้องเกี่ยวกับการเขียน HTML?",
    options: [
      "หาก Browser เจอ Tag ที่ไม่รู้จัก จะหยุดทำงานและแจ้ง Error ทันที",
      "สามารถปิด Tag สลับลำดับกันได้ เช่น <p><b>text</p></b>",
      "<!DOCTYPE html> ต้องอยู่บรรทัดแรกสุดก่อน <html> เสมอ",
      "Character Entities เช่น &lt; ไม่สนใจตัวพิมพ์เล็ก-ใหญ่"
    ],
    answer: 2,
    explanation: "<!DOCTYPE html> ต้องอยู่อันแรกสุด, Unknown tags จะถูก ignore ไม่แจ้ง Error, ห้ามปิด tag ซ้อนเหลื่อมกัน และ Entities เป็น case-sensitive"
  },
  {
    topic: "Lec 2: Form Validation",
    question: "Pattern Regex ใดที่ยอมรับตัวเลข 2 หลัก ตามด้วยเลข 88 และตามด้วยตัวเลขอีก 3 หลัก?",
    options: ["[0-9]{2}88[0-9]{3}", "[A-Z]{2}88[0-9]{3}", "\\d{2}-88-\\d{3}", "[0-9]{3}88[0-9]{2}"],
    answer: 0,
    explanation: "[0-9]{2}88[0-9]{3} เช่น 6288999 ตรงตามตัวอย่างในสไลด์ Lecture 2"
  },
  {
    topic: "Lec 3: CSS Specificity",
    question: "หากมีกฎ CSS ทั้งหมดนี้อยู่ในไฟล์เดียวกัน แท็ก <h1 id='blue' class='green'> จะได้สีพื้นหลังใด?\n1) #header {background: blue;}\n2) h1.green {background: green;}\n3) h1 {background: yellow;}\n4) .red {background: red;}",
    options: ["blue", "green", "yellow", "red"],
    answer: 1,
    explanation: "#header และ .red ไม่ตรงกับ Element นี้ ส่วน h1.green มี Specificity สูงกว่า h1 เฉยๆ จึงชนะได้สี green"
  },
  {
    topic: "Lec 3: CSS Cascading",
    question: "ถ้า <style> (Internal CSS) และ <link> (External CSS) ใช้ Selector ความเจาะจงเท่ากัน (เช่น .colored ทั้งคู่) แต่ <link> อยู่ล่างกว่า <style> ผลจะเป็นอย่างไร?",
    options: [
      "Internal CSS ชนะเสมอ",
      "External CSS ชนะเพราะเขียนทีหลัง (ศักดิ์เท่ากัน)",
      "Browser ใช้ค่า Default แทน",
      "เกิด CSS Conflict Error"
    ],
    answer: 1,
    explanation: "Internal และ External CSS มีลำดับความสำคัญเท่ากัน ตัวที่อยู่ทีหลัง (ล่างกว่า) จะเขียนทับตัวก่อนหน้า"
  },
  {
    topic: "Lec 4: Bootstrap 5 Grid",
    question: "ในระบบ Grid ของ Bootstrap 5 คลาส .col-sm-6 สองคอลัมน์ใน .row จะมีพฤติกรรมอย่างไร?",
    options: [
      "แบ่งครึ่ง 50/50 เมื่อจอ >= 576px และซ้อนกันแนวตั้งเมื่อจอ < 576px",
      "ซ้อนกันแนวตั้งตลอดเวลา",
      "แบ่งครึ่ง 50/50 ทุกขนาดหน้าจอแม้จอมือถือเล็ก",
      "ใช้ได้สูงสุด 10 คอลัมน์ต่อแถว"
    ],
    answer: 0,
    explanation: "Bootstrap Grid มี 12 คอลัมน์ต่อแถว และ sm breakpoint คือ 576px (ต่ำกว่านั้นจะ stack แนวตั้ง)"
  },
  {
    topic: "Lec 5: JS Variables & Operators",
    question: "ผลลัพธ์ของ \"1\" === 1 และ \"1\" == 1 ใน JavaScript คือข้อใด?",
    options: ["true และ true", "false และ true", "true และ false", "false และ false"],
    answer: 1,
    explanation: "=== เช็กทั้งค่าและชนิดข้อมูล (String !== Number จึงได้ false) ส่วน == แปลงชนิดก่อนเทียบจึงได้ true"
  },
  {
    topic: "Lec 5: JS Loops",
    question: "เมื่อกำหนด n = 1; ข้อใดคือความแตกต่างระหว่าง while (n < 1) กับ do { ... } while (n < 1); ?",
    options: [
      "while รัน 1 รอบ, do-while รัน 0 รอบ",
      "while รัน 0 รอบ, do-while รันอย่างน้อย 1 รอบ",
      "ทั้งคู่รัน 0 รอบเหมือนกัน",
      "เกิด Infinite Loop ทั้งคู่"
    ],
    answer: 1,
    explanation: "while เป็น Pre-test loop (เช็กก่อนทำ จึงได้ 0 รอบ) ส่วน do-while เป็น Post-test loop (ทำก่อนเช็ก จึงรันอย่างน้อย 1 รอบเสมอ)"
  },
  {
    topic: "Lec 9: Node.js Architecture",
    question: "ข้อใดกล่าวถูกต้องเกี่ยวกับ Node.js?",
    options: [
      "เหมาะกับงาน Computation-intensive (คำนวณ CPU หนักๆ)",
      "มีตัวแปร window และ document เหมือนใน Browser",
      "ใช้ Single-Thread Event Loop (Non-blocking I/O) เหมาะกับงาน I/O-intensive",
      "อ่านไฟล์ด้วย fs.readFile() หลายไฟล์พร้อมกันจะเสร็จตามลำดับบรรทัดเสมอ"
    ],
    answer: 2,
    explanation: "Node.js ไม่มี window/document ไม่เหมาะกับงาน CPU หนักๆ และ fs.readFile() แบบ async มีลำดับเสร็จไม่แน่นอน"
  },
  {
    topic: "Lec 10: Express Form Handling",
    question: "เมื่อส่งฟอร์มด้วย method=\"POST\" ใน Express ต้องอ่านค่าจากตัวแปรใด และต้องใช้ Middleware อะไร?",
    options: [
      "req.query และไม่ต้องใช้ Middleware",
      "req.body และต้องใช้ express.json() + express.urlencoded({ extended: true })",
      "req.params และต้องใช้ cookie-parser",
      "req.body และต้องใช้ express.static()"
    ],
    answer: 1,
    explanation: "GET อ่านจาก req.query ส่วน POST อ่านจาก req.body โดยต้องเปิดใช้ express.json() และ express.urlencoded({ extended: true })"
  },
  {
    topic: "Lec 11: Cookies vs Sessions",
    question: "ข้อใดคือข้อเท็จจริงเกี่ยวกับ express-session และ Cookies?",
    options: [
      "Cookies เก็บฝั่ง Server ส่วน Session เก็บฝั่ง Browser",
      "MemoryStore ของ express-session ถูกออกแบบมาเพื่อ Production โดยเฉพาะ",
      "Cookies ฝั่ง Client สามารถอ่านและดูได้ผ่าน DevTools ส่วน Session เก็บฝั่ง Server",
      "res.clearCookie() ใช้ลบตัวแปรใน req.session"
    ],
    answer: 2,
    explanation: "Cookies เก็บฝั่ง Client (ดูได้ใน DevTools), Session เก็บฝั่ง Server และ MemoryStore ไม่เหมาะกับ Production"
  },
  {
    topic: "Lec 12: Client Storage",
    question: "ความแตกต่างสำคัญระหว่าง Cookies กับ localStorage คือข้อใด?",
    options: [
      "localStorage จุได้ ~4KB ส่วน Cookies จุได้ ~5MB",
      "Cookies ถูกส่งไปกับทุก HTTP Request ในโดเมนเดียวกัน ส่วน localStorage ไม่ถูกส่งอัตโนมัติ",
      "localStorage หมดอายุทันทีเมื่อปิด Tab",
      "Cookies อ่านได้เฉพาะฝั่ง JS เท่านั้น"
    ],
    answer: 1,
    explanation: "Cookies จุ ~4KB และส่งไปกับทุก HTTP Request ส่วน localStorage จุ ~5MB อยู่ฝั่ง Client เท่านั้น (ตัวที่หายเมื่อปิด Tab คือ sessionStorage)"
  },
  {
    topic: "Lec 12: REST HTTP Methods",
    question: "ความแตกต่างระหว่าง POST กับ PUT ในหลักการ REST คือข้อใด?",
    options: [
      "POST เป็น Idempotent ส่วน PUT ไม่เป็น Idempotent",
      "ใช้ POST เมื่อ Server เป็นผู้กำหนด URI ของข้อมูลใหม่, ใช้ PUT เมื่อ Client เป็นผู้กำหนด URI เอง",
      "POST ใช้ลบข้อมูล ส่วน PUT ใช้อ่านข้อมูล",
      "ไม่มีความแตกต่าง ใช้แทนกันได้ทุกกรณี"
    ],
    answer: 1,
    explanation: "POST (Not Idempotent) ให้ Server กำหนด URI ใหม่ ส่วน PUT (Idempotent) Client เป็นคนระบุ URI"
  },
  {
    topic: "Lec 13: CORS & JWT",
    question: "โครงสร้างของ JWT (xxxxx.yyyyy.zzzzz) ประกอบด้วย 3 ส่วนใดตามลำดับ?",
    options: [
      "Header, Body, Footer",
      "Header, Payload, Signature",
      "Algorithm, Token, Secret",
      "Username, Password, Expiration"
    ],
    answer: 1,
    explanation: "JWT มี 3 ส่วนคั่นด้วยจุดคือ Header . Payload (Claims) . Signature"
  },
  {
    topic: "Lec 14: React Props & State",
    question: "ข้อใดเป็นกฎสำคัญของ React ในการจัดการข้อมูล?",
    options: [
      "Component ลูกสามารถแก้ไขค่า this.props ของตัวเองได้โดยตรง",
      "การอัปเดต State สามารถทำได้โดยตรงเช่น this.state.x = 5",
      "Props เป็น Read-Only และเมื่อต้องการแชร์ข้อมูลระหว่างลูก ให้ทำ Lifting State Up ไปไว้ที่ Parent",
      "ใน React แท็ก <textarea> ต้องใส่ข้อความไว้ระหว่างแท็กเปิดและแท็กปิดเหมือน HTML"
    ],
    answer: 2,
    explanation: "Props ห้ามแก้ (Read-Only), State ต้องแก้ผ่าน setState(), และ <textarea> ใน React ใช้ attribute value={...}"
  }
];
