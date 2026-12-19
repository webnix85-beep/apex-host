import React from 'react';
import {
  Server, Cpu, HardDrive, ShieldCheck, Zap, Headphones,
  Gamepad2, Database, Globe, Crown, ChevronRight,
  Menu, X, Check, Rocket, Gift, Network
} from 'lucide-react';
import { motion } from 'framer-motion';
import './index.css';

const discord = 'https://discord.gg/PEtRG8dx3';

const plans = [
  {
    name: 'Silver', price: '199', ram: '4 GB', cpu: '100%',
    storage: '25 GB', backup: '1 Backup Slot',
    database: '1 MySQL Database', extra: 'Pterodactyl Panel',
    desc: 'Perfect for small friend groups and vanilla survival.',
    icon: Server
  },
  {
    name: 'Gold', price: '299', ram: '6 GB', cpu: '150%',
    storage: '40 GB', backup: '2 Backup Slots',
    database: '2 MySQL Databases', extra: 'Free Subdomain',
    desc: 'Ideal for SMPs, plugins and GeyserMC crossplay.',
    icon: Zap, popular: true
  },
  {
    name: 'Diamond', price: '399', ram: '8 GB', cpu: '200%',
    storage: '60 GB', backup: '3 Backup Slots',
    database: '3 MySQL Databases', extra: 'Free Subdomain',
    desc: 'Built for growing communities and light modpacks.',
    icon: Crown
  },
  {
    name: 'Netherite', price: '599', ram: '12 GB', cpu: '300%',
    storage: '90 GB', backup: '5 Backup Slots',
    database: '5 MySQL Databases', extra: 'Priority Support',
    desc: 'For heavy SMPs, modpacks and proxy networks.',
    icon: Rocket
  }
];

const rewards = [
  { invites: '2 Invites', ram: '6 GB', cpu: '2 vCPU' },
  { invites: '3 Invites', ram: '12 GB', cpu: '3 vCPU' },
  { invites: '4 Invites', ram: '16 GB', cpu: '4 vCPU', storage: '40 GB Storage' },
  { invites: '6 Invites', ram: '24 GB', cpu: '6 vCPU', storage: '60 GB Storage', max: true }
];

function App() {
  const [menu, setMenu] = React.useState(false);

  return (
    <div className="app">
      <nav className="navbar">
        <a href="#home" className="brand">
          <span className="brand-icon"><Server size={23}/></span>
          <span>APEX<span className="accent">HOST</span><small>PREMIUM HOSTING</small></span>
        </a>
        <button className="menu-toggle" onClick={() => setMenu(!menu)}>
          {menu ? <X/> : <Menu/>}
        </button>
        <div className={`nav-links ${menu ? 'open' : ''}`}>
          <a href="#home" onClick={() => setMenu(false)}>Home</a>
          <a href="#minecraft" onClick={() => setMenu(false)}>Minecraft</a>
          <a href="#vps" onClick={() => setMenu(false)}>VPS Hosting</a>
          <a href="#features" onClick={() => setMenu(false)}>Features</a>
          <a className="nav-cta" href={discord} target="_blank" rel="noreferrer">Contact Support ↗</a>
        </div>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-glow"></div>
          <div className="hero-content">
            <motion.div initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{duration:.6}}>
              <div className="eyebrow"><span className="live-dot"></span> NEXT-GEN GAME SERVER HOSTING</div>
              <h1>POWER YOUR<br/><span className="gradient-text">MINECRAFT WORLD.</span></h1>
              <p>Experience powerful Minecraft hosting with high-frequency Intel® Core™ i7 processors, NVMe storage and DDoS protection.</p>
              <div className="hero-buttons">
                <a className="primary-btn" href="#minecraft">Explore Plans <ChevronRight size={18}/></a>
                <a className="secondary-btn" href={discord} target="_blank" rel="noreferrer">Contact Support</a>
              </div>
              <div className="hero-stats">
                <div><strong>NVMe</strong><span>SSD STORAGE</span></div>
                <div><strong>24/7</strong><span>DDoS MITIGATION*</span></div>
                <div><strong>JAVA +</strong><span>BEDROCK SUPPORT</span></div>
              </div>
            </motion.div>
          </div>
          <div className="hero-art">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="server-visual">
              <Server size={100} strokeWidth={1}/>
              <span className="server-light"></span>
            </div>
            <div className="floating-tag tag-one"><Zap size={16}/> HIGH PERFORMANCE</div>
            <div className="floating-tag tag-two"><ShieldCheck size={16}/> DDoS PROTECTION</div>
          </div>
          <div className="hero-bottom">BUILT FOR YOUR NEXT ADVENTURE <span>✦</span> POWERED FOR PERFORMANCE</div>
        </section>

        <section className="section" id="minecraft">
          <div className="section-heading">
            <div className="eyebrow">CHOOSE YOUR POWER</div>
            <h2>MINECRAFT <span className="gradient-text">HOSTING</span></h2>
            <p>Find the perfect server plan for your Minecraft community.</p>
          </div>

          <div className="plans-grid">
            {plans.map((p,i) => {
              const Icon = p.icon;
              return (
                <motion.article className={`plan-card ${p.popular ? 'popular' : ''}`} key={p.name}
                  initial={{opacity:0,y:25}} whileInView={{opacity:1,y:0}}
                  viewport={{once:true}} transition={{delay:i*.08}}>
                  {p.popular && <div className="popular-label">MOST POPULAR</div>}
                  <div className="plan-icon"><Icon size={25}/></div>
                  <h3>{p.name} <span>PLAN</span></h3>
                  <p className="plan-desc">{p.desc}</p>
                  <div className="price">₹{p.price}<span> / month</span></div>
                  <div className="plan-divider"></div>
                  <div className="spec-list">
                    <div><span><Server/> RAM</span><b>{p.ram} DDR4</b></div>
                    <div><span><Cpu/> CPU</span><b>{p.cpu} Intel Core i7</b></div>
                    <div><span><HardDrive/> Storage</span><b>{p.storage} NVMe</b></div>
                    <div><span><Database/> Backups</span><b>{p.backup}</b></div>
                    <div><span><Database/> Database</span><b>{p.database}</b></div>
                    <div><span><Check/> Extra</span><b>{p.extra}</b></div>
                  </div>
                  <a className="plan-btn" href={discord} target="_blank" rel="noreferrer">Contact Support for Purchasing <ChevronRight size={17}/></a>
                </motion.article>
              );
            })}
          </div>

          <div className="custom-plan">
            <div><Crown size={28}/><div><h3>Need More Power?</h3><p>Custom 16GB+ plans starting at ₹799 / month. Open a ticket for a custom quote.</p></div></div>
            <a href={discord} target="_blank" rel="noreferrer">Contact Support <ChevronRight size={17}/></a>
          </div>
        </section>

        <section className="included-section" id="features">
          <div className="section-heading">
            <div className="eyebrow">EVERYTHING YOU NEED</div>
            <h2>BUILT FOR <span className="gradient-text">PERFORMANCE</span></h2>
            <p>Powerful features included with every Minecraft plan.</p>
          </div>
          <div className="features-grid">
            {[
              [Zap,'Instant Setup','Setup after payment verification.'],
              [ShieldCheck,'DDoS Mitigation','24/7 DDoS mitigation.'],
              [Gamepad2,'Java & Bedrock','Support for Java and Bedrock editions.'],
              [HardDrive,'NVMe Storage','Fast NVMe SSD storage.'],
              [Network,'Full SFTP Access','Access and manage your server files.'],
              [Database,'Game Flexibility','Paper, Purpur, Spigot, Forge, Fabric and Velocity.']
            ].map(([Icon,title,desc]) => <div className="feature-card" key={title}><Icon/><h3>{title}</h3><p>{desc}</p></div>)}
          </div>
        </section>

        <section className="section vps-section" id="vps">
          <div className="section-heading">
            <div className="eyebrow">INVITE. UNLOCK. POWER UP.</div>
            <h2>VPS INVITE <span className="gradient-text">REWARDS</span></h2>
            <p>Invite more people and unlock bigger VPS resources.</p>
          </div>
          <div className="reward-grid">
            {rewards.map((r,i)=><div className={`reward-card ${r.max?'max-reward':''}`} key={r.invites}>
              {r.max && <div className="popular-label">MAX REWARD</div>}
              <Gift size={27}/><h3>{r.invites}</h3>
              <div className="reward-stat"><span>RAM</span><b>{r.ram}</b></div>
              <div className="reward-stat"><span>CPU</span><b>{r.cpu}</b></div>
              {r.storage && <div className="reward-stat"><span>STORAGE</span><b>{r.storage}</b></div>}
            </div>)}
          </div>
          <div className="vps-specs">
            <h3><Server/> VPS Specifications</h3>
            <div className="vps-spec-grid">
              <div><span>CPU</span><b>Intel® Xeon® E5-2640 v2</b></div>
              <div><span>Frequency</span><b>2.00 GHz</b></div>
              <div><span>Location</span><b>Peru 🇵🇪</b></div>
              <div><span>Root Access</span><b>Full Root Access</b></div>
              <div><span>IPv4</span><b>Shared IPv4</b></div>
              <div><span>Virtualization</span><b>Docker</b></div>
              <div><span>Operating System</span><b>Your Choice</b></div>
              <div><span>Price</span><b className="free-text">Completely FREE</b></div>
            </div>
            <div className="lifetime"><Crown/> LIFETIME — NO MONTHLY PAYMENTS!</div>
            <a className="primary-btn vps-btn" href={discord} target="_blank" rel="noreferrer">Contact Support to Claim <ChevronRight size={18}/></a>
          </div>
        </section>

        <section className="final-cta">
          <div className="eyebrow">YOUR NEXT ADVENTURE STARTS HERE</div>
          <h2>READY TO <span className="gradient-text">POWER UP?</span></h2>
          <p>Have questions or want to purchase a plan? Our support team is here to help.</p>
          <a className="primary-btn" href={discord} target="_blank" rel="noreferrer"><Headphones size={18}/> Contact Support for Purchasing</a>
        </section>
      </main>

      <footer>
        <a href="#home" className="brand"><span className="brand-icon"><Server size={21}/></span><span>APEX<span className="accent">HOST</span><small>PREMIUM HOSTING</small></span></a>
        <p>Power your world. Build your adventure.</p>
        <a href={discord} target="_blank" rel="noreferrer">Discord Support ↗</a>
        <div className="footer-bottom">© {new Date().getFullYear()} Apex Host. All rights reserved.</div>
      </footer>
    </div>
  );
}

export default App;
