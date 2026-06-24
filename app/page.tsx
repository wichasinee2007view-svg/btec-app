export default function Home() {
  return (
    <div className="home-page">
      <main className="page-shell">
        <header className="topbar">
          <div className="brand">
            <span className="brand-mark">IT</span>
            <div>
              <p className="brand-name">BTEC Repair</p>
              <p className="brand-subtitle">รับซ่อมอุปกรณ์ไอทีออนไลน์</p>
            </div>
          </div>
          <nav className="topnav">
            <a href="#services">บริการ</a>
            <a href="#profile">ผู้พัฒนา</a>
            <a href="#booking">ขั้นตอน</a>
          </nav>
        </header>

        <section className="hero">
          <span className="hero-badge">บริการรับซ่อมอุปกรณ์ไอทีออนไลน์</span>
          <div className="hero-content">
            <h1 className="hero-title">ซ่อมเร็ว ทันใจ ทุกปัญหาไอที</h1>
            <p className="hero-text">
              บริการรับซ่อมคอมพิวเตอร์ โน้ตบุ๊ก มือถือ แท็บเล็ต และอุปกรณ์สำนักงาน
              ด้วยทีมงานผู้เชี่ยวชาญ พร้อมรับ-ส่งถึงบ้าน และติดตามสถานะได้ง่ายผ่านระบบออนไลน์
            </p>
            <div className="hero-actions">
              <a href="#booking" className="button button-primary">
                ขอรับบริการ
              </a>
              <a href="#services" className="button button-secondary">
                ดูบริการทั้งหมด
              </a>
            </div>
          </div>
          <aside className="hero-aside">
            <div className="hero-card">
              <div className="hero-card-number">24</div>
              <div>
                <p className="hero-card-title">ชั่วโมงตอบกลับ</p>
                <p className="hero-card-text">ทีมช่างพร้อมช่วยเหลือทันที</p>
              </div>
            </div>
            <div className="hero-highlights">
              <div className="highlight-item">
                <span>✔</span>
                <p>ประเมินราคาฟรี</p>
              </div>
              <div className="highlight-item">
                <span>✔</span>
                <p>รับเครื่องถึงบ้าน</p>
              </div>
              <div className="highlight-item">
                <span>✔</span>
                <p>รับประกันผลงาน 30 วัน</p>
              </div>
            </div>
          </aside>
        </section>

        <section className="section" id="services">
          <div className="section-header">
            <p className="section-label">บริการหลัก</p>
            <h2 className="section-title">ดูแลทุกปัญหาไอทีอย่างมืออาชีพ</h2>
          </div>
          <div className="service-grid">
            <article className="card">
              <p className="card-tag">ฮาร์ดแวร์</p>
              <h3 className="card-title">ซ่อมคอมพิวเตอร์และโน้ตบุ๊ก</h3>
              <p className="card-text">เปลี่ยนฮาร์ดไดรฟ์, จอแตก, แบตเตอรี่เสื่อม, อัปเกรด RAM</p>
            </article>
            <article className="card">
              <p className="card-tag">ซอฟต์แวร์</p>
              <h3 className="card-title">ติดตั้งและแก้ไขระบบ</h3>
              <p className="card-text">ติดตั้งวินโดวส์, กู้ข้อมูล, ป้องกันไวรัส, ซ่อมระบบช้า</p>
            </article>
            <article className="card">
              <p className="card-tag">มือถือ</p>
              <h3 className="card-title">ซ่อมมือถือและแท็บเล็ต</h3>
              <p className="card-text">หน้าจอแตก, ชาร์จไม่เข้า, ปัญหา Wi-Fi/Bluetooth</p>
            </article>
            <article className="card">
              <p className="card-tag">บริการครบวงจร</p>
              <h3 className="card-title">หลังการขายและพาร์ทเนอร์</h3>
              <p className="card-text">รับประกันงานซ่อมภายใน 30 วัน พร้อมตรวจเช็คระบบ</p>
            </article>
          </div>
        </section>

        <section className="section developer-profile" id="profile">
          <div className="section-header">
            <p className="section-label">ทีมผู้พัฒนา</p>
            <h2 className="section-title">นางสาววิชาสิณี คำระกาย</h2>
          </div>
          <div className="profile-card">
            <p className="profile-role">ปวส. 1 | นักพัฒนาเว็บ</p>
            <p className="profile-description">
              ผู้เชี่ยวชาญด้าน Next.js, JavaScript, เทคโนโลยีเว็บ และการเขียนโปรแกรม
              พร้อมบริการซ่อมอุปกรณ์ไอทีทุกอย่างได้อย่างรวดเร็วและมืออาชีพ
            </p>
            <div className="profile-badges">
              <span>Next.js</span>
              <span>JavaScript</span>
              <span>UX/UI</span>
              <span>ซ่อมได้ทุกอย่าง</span>
            </div>
          </div>
        </section>

        <section className="section" id="booking">
          <div className="section-header">
            <p className="section-label">ขั้นตอนง่าย ๆ</p>
            <h2 className="section-title">ซ่อมง่ายภายในไม่กี่ขั้นตอน</h2>
          </div>
          <div className="process-list">
            <div className="process-step">
              <span className="process-step-number">1</span>
              <h3 className="process-step-title">แจ้งอาการ</h3>
              <p className="process-step-text">บอกปัญหาและอุปกรณ์ที่ต้องการให้ช่างตรวจสอบ</p>
            </div>
            <div className="process-step">
              <span className="process-step-number">2</span>
              <h3 className="process-step-title">ส่งเครื่อง</h3>
              <p className="process-step-text">เลือกบริการรับ-ส่งถึงบ้านหรือส่งที่ร้าน</p>
            </div>
            <div className="process-step">
              <span className="process-step-number">3</span>
              <h3 className="process-step-title">ประเมินราคา</h3>
              <p className="process-step-text">ทีมช่างแจ้งราคาพร้อมรายละเอียดก่อนซ่อม</p>
            </div>
            <div className="process-step">
              <span className="process-step-number">4</span>
              <h3 className="process-step-title">รับเครื่องคืน</h3>
              <p className="process-step-text">ส่งคืนเครื่องพร้อมใช้งานได้รวดเร็วและปลอดภัย</p>
            </div>
          </div>
        </section>

        <section className="section cta-strip">
          <div>
            <p className="section-label">พร้อมเริ่มใช้งาน</p>
            <h2 className="section-title">ติดต่อเราเพื่อรับบริการซ่อมทันที</h2>
          </div>
          <a href="#booking" className="button button-primary">
            เริ่มแจ้งซ่อมตอนนี้
          </a>
        </section>
      </main>
    </div>
  );
}
