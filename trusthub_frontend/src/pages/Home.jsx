import React, { useState, useEffect } from 'react';

export default function Home({ setPage }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const impactSlides = [
    {
      id: 1,
      title: "Empowering Next-Generation Minds",
      subtitle: "Rural Education Initiative",
      description: "Millions of intelligent children drop out of school simply because their families cannot afford extremely basic necessities—notebooks, uniforms, or the transport fare to the nearest village school. We channel unused wealth specifically to sponsor the complete academic cycle for impoverished students. By destroying the financial barrier to education, we're not just helping individuals; we're breaking entire generational cycles of poverty. An educated child becomes an independent adult capable of uplifting their entire family and local community. Your contribution paves the exact road to global literacy.",
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2000&auto=format&fit=crop" 
    },
    {
      id: 2,
      title: "Standing With Our Farmers",
      subtitle: "Agricultural Crisis Relief",
      description: "Farmers are the undisputed backbone of our civilization, yet unpredictable droughts and failed monsoons routinely push them into catastrophic financial ruin and tragic distress. When crops fail, farmer families face an immediate existential crisis and severe starvation. JoinCareChain implements rapid economic intervention, paying off devastating micro-loans and providing emergency rations to rural agricultural workers. We aim to rehabilitate their livelihoods through direct digital capital, bridging the gap between urban surplus wealth and the critical agricultural deficit. Together, we preserve the hands that feed the world.",
      image: "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?q=80&w=2000&auto=format&fit=crop"
    },
    {
      id: 3,
      title: "Immediate Global Humanitarian Aid",
      subtitle: "Disaster & Medical Rehabilitation",
      description: "Whether it is catastrophic floods wiping out entire coastal villages or innocent civilians displaced by global conflict, immediate, unbureaucratic capital is life-saving. Traditional charities can take weeks to mobilize; our digital ledger system ensures that your excess funds are instantly routed to on-ground medical units, mobile hospitals, and vital resource distribution centers in real-time. From critical surgeries for underprivileged individuals to massive shelter camps, every cent goes exactly where humanity demands it most. We turn passive empathy into immediate, verifiable, ground-level action.",
      image: "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?q=80&w=2000&auto=format&fit=crop"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % impactSlides.length);
    }, 6000); // Rotate every 6 seconds
    return () => clearInterval(timer);
  }, [impactSlides.length]);

  return (
    <div>
      <div className="container">
        {/* HERO SECTION */}
        <section className="hero">
          <div className="hero-content">
            <div style={{display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(37, 99, 235, 0.1)', color: 'var(--primary-color)', padding: '6px 16px', borderRadius: '50px', marginBottom: '24px', fontSize: '0.875rem', fontWeight: 600}}>
              <span style={{width: 8, height: 8, borderRadius: '50%', background: 'var(--primary-color)'}}></span>
              Transforming Extra Wealth into Life-Saving Aid
            </div>
            <h1 className="title-glow">JoinCareChain</h1>
            <p><strong>"To ensure donations reach the right hands with complete transparency and trust."</strong><br/><br/>Every day, individuals hold onto extra, unused money while millions struggle to survive. We are a registered Public Charitable Trust. JoinCareChain offers complete transparency, directly managing donations for Education, Food Distribution, Farmer Support, Medical Aid, and Disaster / Humanitarian Relief.</p>
            <div style={{display: 'flex', gap: '16px'}}>
              <button onClick={() => setPage('campaigns')} className="btn btn-primary">View Self Campaigns <span style={{fontSize:'18px', marginLeft: '6px'}}>➡️</span></button>
              <button onClick={() => setPage('trusts')} className="btn btn-outline">View Verified Trusts</button>
            </div>
          </div>
          <div className="hero-image-wrapper">
             <img src="/hero_banner.png" alt="Disaster Relief Volunteering" />
          </div>
        </section>

        {/* IMPACT CAROUSEL SECTION */}
        <section style={{padding: '60px 0 100px'}}>
           <div style={{textAlign: 'center', marginBottom: '40px'}}>
             <h2 className="section-title" style={{marginBottom: '16px'}}>Where Every Rupee Matters</h2>
             <p style={{color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '800px', margin: '0 auto'}}>Our transparent ledger directly addresses the deepest hardships faced by communities.</p>
           </div>
           
           <div className="carousel-container glass-card" style={{padding: 0, overflow: 'hidden', position: 'relative', display: 'flex'}}>
              {/* Image Side */}
              <div style={{flex: 1, position: 'relative', height: '550px'}}>
                 {impactSlides.map((slide, index) => (
                    <img 
                      key={slide.id}
                      src={slide.image} 
                      alt={slide.title}
                      style={{
                        position: 'absolute', width: '100%', height: '100%', objectFit: 'cover',
                        opacity: index === currentSlide ? 1 : 0,
                        transition: 'opacity 1s ease-in-out',
                        zIndex: index === currentSlide ? 1 : 0
                      }}
                    />
                 ))}
                 <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(0,0,0,0) 50%, rgba(255,255,255,1) 98%)', zIndex: 1}}></div>
              </div>

              {/* Content Side */}
              <div style={{flex: 1, padding: '60px 40px', background: '#fff', position: 'relative', zIndex: 2}}>
                <div style={{minHeight: '380px'}}>
                  <span style={{color: 'var(--primary-color)', fontWeight: 700, fontSize: '0.85rem', letterSpacing: '1px', textTransform: 'uppercase'}}>{impactSlides[currentSlide].subtitle}</span>
                  <h3 style={{fontSize: '2.4rem', color: 'var(--text-primary)', margin: '16px 0 24px', lineHeight: 1.2}}>
                     {impactSlides[currentSlide].title}
                  </h3>
                  <p style={{color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.8}}>
                     {impactSlides[currentSlide].description}
                  </p>
                </div>
                
                {/* Carousel Controls */}
                <div style={{display: 'flex', gap: '12px', marginTop: '30px', alignItems: 'center'}}>
                   {impactSlides.map((_, index) => (
                      <button 
                         key={index} 
                         onClick={() => setCurrentSlide(index)}
                         style={{
                           width: index === currentSlide ? '32px' : '10px',
                           height: '10px',
                           borderRadius: '10px',
                           background: index === currentSlide ? 'var(--primary-color)' : '#cbd5e1',
                           border: 'none',
                           cursor: 'pointer',
                           transition: 'all 0.3s ease'
                         }}
                         aria-label={`Go to slide ${index + 1}`}
                      />
                   ))}
                </div>
              </div>
           </div>
        </section>
      </div>

      {/* LOCAL HARDSHIP DISCOVERY BOARD - FULL WIDTH BACKGROUND */}
      <section style={{padding: '80px 0', background: '#f1f5f9', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)'}}>
         <div className="container">
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px'}}>
               <div style={{maxWidth: '700px'}}>
                  <h2 style={{fontSize: '2.5rem', marginBottom: '16px', color: 'var(--text-primary)'}}>Local Area Outreach</h2>
                  <p style={{color: 'var(--text-muted)', lineHeight: '1.6'}}>We don't just fund massive NGOs. Explore direct requests from local individuals struggling with profound hardships. <br/><span style={{fontSize: '0.85rem'}}><strong>*Note:</strong> Direct human-to-human funding falls outside our platform's automated scope, but we maintain this board to spotlight people desperately seeking help.</span></p>
               </div>
               <button className="btn btn-outline" style={{background: '#fff'}}>Apply For Support</button>
            </div>

            <div className="grid-3">
               {/* Local Request 1 */}
               <div className="glass-card" style={{borderLeft: '4px solid #e11d48', background: '#fff', display: 'flex', flexDirection: 'column'}}>
                  <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '12px'}}>
                     <span style={{fontSize: '0.875rem', fontWeight: 600, color: '#e11d48'}}>MEDICAL EMERGENCY</span>
                     <span style={{fontSize: '0.75rem', color: 'var(--text-muted)'}}>Chennai (2km away)</span>
                  </div>
                  <h3 style={{marginBottom: '8px', fontSize: '1.1rem'}}>Rajesh Kumar (Age 45)</h3>
                  <p style={{color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '16px'}}>
                     "I lost my daily wage job due to a sudden severe spinal injury. I have two daughters and urgently need ₹12,000 to cover this month's medications and groceries."
                  </p>
                  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto'}}>
                     <strong style={{color: 'var(--text-primary)'}}>₹12,000 required</strong>
                     <button className="btn btn-primary" style={{padding: '8px 16px', fontSize: '0.875rem'}}>Connect directly</button>
                  </div>
               </div>

               {/* Local Request 2 */}
               <div className="glass-card" style={{borderLeft: '4px solid #eab308', background: '#fff', display: 'flex', flexDirection: 'column'}}>
                  <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '12px'}}>
                     <span style={{fontSize: '0.875rem', fontWeight: 600, color: '#eab308'}}>EXTREME HUNGER</span>
                     <span style={{fontSize: '0.75rem', color: 'var(--text-muted)'}}>Coimbatore (18km away)</span>
                  </div>
                  <h3 style={{marginBottom: '8px', fontSize: '1.1rem'}}>The Lakshmi Family</h3>
                  <p style={{color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '16px'}}>
                     "Our agriculture crops completely failed due to drought. We are surviving on one meal a day. We need ₹5,000 simply to afford basic rice and lentils for the family."
                  </p>
                  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto'}}>
                     <strong style={{color: 'var(--text-primary)'}}>₹5,000 required</strong>
                     <button className="btn btn-primary" style={{padding: '8px 16px', fontSize: '0.875rem'}}>Connect directly</button>
                  </div>
               </div>

               {/* Local Request 3 */}
               <div className="glass-card" style={{borderLeft: '4px solid #10b981', background: '#fff', display: 'flex', flexDirection: 'column'}}>
                  <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '12px'}}>
                     <span style={{fontSize: '0.875rem', fontWeight: 600, color: '#10b981'}}>EDUCATION CRISIS</span>
                     <span style={{fontSize: '0.75rem', color: 'var(--text-muted)'}}>Madurai (Local Sector)</span>
                  </div>
                  <h3 style={{marginBottom: '8px', fontSize: '1.1rem'}}>Aarti Vignesh (Age 19)</h3>
                  <p style={{color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '16px'}}>
                     "I am about to be expelled from my nursing college because I cannot pay the final semester fee of ₹25,000 after my father passed away unexpectedly."
                  </p>
                  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto'}}>
                     <strong style={{color: 'var(--text-primary)'}}>₹25,000 required</strong>
                     <button className="btn btn-primary" style={{padding: '8px 16px', fontSize: '0.875rem'}}>Connect directly</button>
                  </div>
               </div>
            </div>
         </div>
      </section>

      <div className="container">
        {/* TRANSPARENCY SECTION */}
        <section style={{padding: '80px 0'}}>
           <div className="glass-card" style={{display: 'flex', alignItems: 'center', gap: '40px', background: 'var(--card-bg)'}}>
             <div style={{flex: 1}}>
                <h2 style={{fontSize: '2.2rem', marginBottom: '24px'}}>Maximum Impact via Ledger Trace</h2>
                <p style={{color: 'var(--text-muted)', marginBottom: '20px', fontSize: '1.05rem', lineHeight: '1.6'}}>
                  We understand that giving away your unused wealth is a massive decision. We utilize digital ledger tracing so you can see exactly where every Rupee goes. Whether it's a globally active disaster self-campaign or an independently verified NGO, we guarantee delivery.
                </p>
                <div style={{display: 'flex', gap: '16px', marginBottom: '32px'}}>
                    <div style={{background: 'rgba(37,99,235,0.05)', padding: '12px 16px', borderRadius: '8px', flex: 1}}>
                       <span style={{display: 'block', fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary-color)'}}>0%</span>
                       <span style={{fontSize: '0.875rem', color: 'var(--text-muted)'}}>Platform Fees</span>
                    </div>
                    <div style={{background: 'rgba(37,99,235,0.05)', padding: '12px 16px', borderRadius: '8px', flex: 1}}>
                       <span style={{display: 'block', fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary-color)'}}>100%</span>
                       <span style={{fontSize: '0.875rem', color: 'var(--text-muted)'}}>Direct Online Transfer</span>
                    </div>
                </div>
                <button className="btn btn-primary" onClick={() => setPage('campaigns')}>Route Your Excess Funds</button>
             </div>
             <div style={{flex: 1}}>
                 <img style={{width: '100%', borderRadius: '16px', boxShadow: '0 20px 40px rgba(37,99,235,0.1)'}} src="/digital_transfer.png" alt="Digital Transfer Transparency" />
             </div>
           </div>
        </section>
      </div>
    </div>
  );
}
