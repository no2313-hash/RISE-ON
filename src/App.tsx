import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { LucideMenu, LucideArrowRight, LucideX, LucideCheckCircle2 } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

// --- Components ---

const Preloader = ({ onComplete }: { onComplete: () => void; key?: string }) => {
  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{ y: '-100%' }}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 bg-black z-[10000] flex flex-col items-center justify-center text-white"
    >
      <motion.div 
        className="absolute bottom-0 left-0 h-1 bg-white"
        initial={{ width: 0 }}
        animate={{ width: '100%' }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
        onAnimationComplete={onComplete}
      />
    </motion.div>
  );
};

const Navbar = ({ onMenuOpen }: { onMenuOpen: () => void }) => {
  return (
    <nav className="fixed top-0 w-full p-6 md:p-10 flex justify-between items-center z-50 mix-blend-difference text-white">
      <div className="font-display font-bold text-xl tracking-tighter">RISE ON</div>
      <div className="hidden md:flex gap-12 text-[10px] uppercase tracking-[0.3em] font-medium">
        <button onClick={onMenuOpen} className="hover:opacity-50 transition-opacity flex items-center gap-2">
          <span className="w-8 h-px bg-white" />
          MENU
        </button>
      </div>
      <div className="md:hidden">
        <button onClick={onMenuOpen} className="text-[10px] uppercase tracking-widest">메뉴</button>
      </div>
    </nav>
  );
};

const MenuOverlay = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const menuItems = [
    { name: "온·오프라인 마케팅", desc: "병의원 브랜드 가치를 높이는 맞춤형 마케팅 솔루션" },
    { name: "병의원 운영 컨설팅", desc: "데이터 기반의 효율적인 병원 경영 및 운영 전략" },
    { name: "외국인 환자 유치", desc: "글로벌 네트워크를 통한 외국인 환자 유치 및 케어" },
    { name: "절세 및 법률 서비스", desc: "전문가 그룹을 통한 병의원 맞춤형 세무·법률 자문" },
    { name: "헬스케어 시스템", desc: "지속 가능한 체계적인 사후관리 및 검진 시스템" },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-dark text-white p-10 md:p-20 flex flex-col justify-between"
        >
          <div className="flex justify-between items-start">
            <div className="font-display font-bold text-2xl tracking-tighter">RISE ON</div>
            <button 
              onClick={onClose}
              className="text-[10px] uppercase tracking-[0.3em] hover:opacity-50 transition-opacity"
            >
              CLOSE [X]
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-20 items-center">
            <nav className="flex flex-col gap-6 md:gap-10">
              {menuItems.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1 + 0.2 }}
                  className="group cursor-pointer"
                >
                  <div className="text-[10px] text-white/30 mb-2 font-mono">0{i + 1}</div>
                  <h3 className="text-3xl md:text-5xl font-display group-hover:text-accent transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-xs text-white/40 mt-2 max-w-xs opacity-0 group-hover:opacity-100 transition-opacity">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </nav>

            <div className="hidden md:block border-l border-white/10 pl-20">
              <div className="text-[10px] uppercase tracking-[0.5em] text-white/30 mb-10">Contact</div>
              <div className="text-2xl font-light mb-2">010-8975-0460</div>
              <div className="text-2xl font-light mb-10">lozy211@google.com</div>
            </div>
          </div>

          <div className="flex justify-between items-end text-[10px] uppercase tracking-widest text-white/20">
            <div>© 2025 RISE ON MEDICAL CARE</div>
            <div className="flex gap-10">
              <a href="#">Instagram</a>
              <a href="#">LinkedIn</a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const Hero = () => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <section ref={container} className="h-screen relative flex items-center justify-center overflow-hidden">
      <motion.img
        style={{ y }}
        src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/482e7b6a-168c-4d0d-b35d-0e2ff4014577_3840w.webp"
        className="absolute inset-0 w-full h-full object-cover brightness-75"
        alt="Dubai Desert"
      />
      <div className="relative z-10 text-center text-white mix-blend-difference px-4">
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ duration: 1.2, ease: [0.33, 1, 0.68, 1], delay: 1.2 }}
            className="font-display text-[12vw] leading-none"
          >
            RISE
          </motion.h1>
        </div>
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ duration: 1.2, ease: [0.33, 1, 0.68, 1], delay: 1.3 }}
            className="font-display text-[12vw] leading-none"
          >
            ON
          </motion.h1>
        </div>
      </div>
    </section>
  );
};

const Intro = () => {
  return (
    <section className="py-32 md:py-48 px-6 md:px-20 grid md:grid-cols-2 gap-16 max-w-[1800px] mx-auto bg-bg">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="font-display text-4xl md:text-6xl leading-tight">
          메디컬 케어의 <br /><span className="text-accent italic">새로운 기준.</span>
        </h2>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-lg md:text-xl font-light leading-relaxed text-dark/70"
      >
        <p className="mb-8">
          라이즈온은 제도화된 신의료서비스 모델과 새로운 플랫폼을 바탕으로 
          종합 MEDICAL WELFARE 산업의 선두주자로 나아가고 있습니다. 
          상호 승리(WIN-WIN)의 길로 유도하는 최적의 MEDICAL SOLUTION을 제시합니다.
        </p>
        <div className="h-px w-full bg-dark/10 my-10" />
        <div className="flex gap-12 text-[10px] uppercase tracking-widest font-semibold text-dark">
          <div>MEDICAL WELFARE</div>
          <div>GLOBAL NETWORK</div>
        </div>
      </motion.div>
    </section>
  );
};

const VisualContent = ({ type, data }: { type: string; data: any }) => {
  if (data.number === "01") { // Marketing
    return (
      <div className="space-y-16">
        {/* Online Marketing Section */}
        <div className="bg-white/5 p-10 rounded-[2.5rem] border border-white/10">
          <div className="text-center mb-12">
            <h4 className="text-accent text-[10px] uppercase tracking-[0.4em] font-bold mb-4">Online Marketing</h4>
            <h5 className="text-3xl font-display text-white mb-4">내원 경로의 60% 이상을 차지하는 온라인 마케팅</h5>
            <p className="text-base text-white/40 max-w-2xl mx-auto">검색하는 온라인 채널마다 <span className="text-accent font-bold">병원 브랜드 노출</span> 되는것이 매우 중요합니다.</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "인스타그램", desc: "globalmedicalcare", icon: "Instagram", color: "from-purple-500 to-pink-500", img: "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/0dccab47-16b0-4716-9e1a-b97f124e3031_1600w.webp" },
              { name: "블로그", desc: "글로벌메디컬케어", icon: "MessageSquare", color: "from-green-500 to-emerald-600", img: "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/aa5ed4de-1a7e-4bb7-b0ea-1a4c511663df_1600w.webp" },
              { name: "검색광고", desc: "파워링크", icon: "Search", color: "from-blue-500 to-indigo-600", img: "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/1c6b6980-54e4-4d8c-9ff6-e09b844d7b01_3840w.webp" },
              { name: "유튜브", desc: "글로벌메디컬케어", icon: "Youtube", color: "from-red-500 to-orange-600", img: "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/482e7b6a-168c-4d0d-b35d-0e2ff4014577_3840w.webp" }
            ].map((platform, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="aspect-[3/4] rounded-3xl bg-white/5 border border-white/10 overflow-hidden mb-4 relative">
                  <img src={platform.img} className="w-full h-full object-cover opacity-40 group-hover:opacity-100 transition-opacity duration-500" alt={platform.name} />
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                    <div className="text-white text-sm font-bold">{platform.name}</div>
                    <div className="text-[10px] text-white/60">{platform.desc}</div>
                  </div>
                </div>
                <div className="text-[11px] font-bold tracking-widest uppercase opacity-40 group-hover:opacity-100 transition-opacity text-center">Channel 0{i+1}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Influencer & Video Marketing */}
        <div className="grid md:grid-cols-2 gap-10">
          <div className="bg-white/5 p-10 rounded-[2.5rem] border border-white/10 flex flex-col justify-center">
            <h4 className="text-accent text-[10px] uppercase tracking-[0.4em] font-bold mb-6">Influencer & Video</h4>
            <h5 className="text-3xl font-display text-white mb-6">인플루언서 마케팅 <span className="text-accent">&</span> 영상 마케팅</h5>
            <p className="text-base text-white/50 leading-relaxed mb-8">
              병원의 니즈를 분석하여 인스타그램, 숏폼 크리에이터 등 각각의 니즈에 맞는 플랫폼에 연결하여 병원과 인플루언서의 맞춤형 마케팅을 진행합니다.
            </p>
            <div className="flex gap-4">
              <div className="px-6 py-2 bg-accent/10 border border-accent/20 rounded-full text-[10px] text-accent font-bold tracking-widest">VIRAL</div>
              <div className="px-6 py-2 bg-white/5 border border-white/10 rounded-full text-[10px] text-white/40 font-bold tracking-widest">SHORT-FORM</div>
            </div>
          </div>
          <div className="relative aspect-video bg-white/5 rounded-[2.5rem] border border-white/10 overflow-hidden group">
            <img 
              src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/0dccab47-16b0-4716-9e1a-b97f124e3031_1600w.webp" 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
              alt="Influencer Marketing"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8 right-8">
              <div className="text-xs font-bold text-white mb-2">건강검진하다 발견한 유방혹 제거 합니다 😲</div>
              <div className="h-1 w-12 bg-accent" />
            </div>
          </div>
        </div>

        {/* Offline Marketing Section */}
        <div className="space-y-10">
          <div className="bg-white/5 p-10 rounded-[2.5rem] border border-white/10">
            <h4 className="text-accent text-[10px] uppercase tracking-[0.4em] font-bold mb-10">Offline Marketing Flow</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {[
                { t: "라이즈온메디케어", d: "헬스케어 파트너들의 의료희망 고객을 다양한 병원과 연계" },
                { t: "고객 상담/예약", d: "니즈가 있는 고객의 분과별 상담을 통해 가장 알맞는 병원 안내" },
                { t: "고객 내원/치료", d: "병원 이용시 불편함 없이 치료에 집중할 수 있도록 1:1 전담 케어지원" },
                { t: "치료 후 보험 보상", d: "보험금 거절, 미지급 처리에 대한 전담변호인단 구성 및 보험피해 최소화" },
                { t: "이용 후 인프라형성", d: "치료 및 진료에 만족 이후 고객의 메디컬서비스 유대관계형성" }
              ].map((step, i) => (
                <div key={i} className="flex flex-col items-center text-center gap-4 group">
                  <div className="w-28 h-28 rounded-full border border-white/10 bg-white/5 flex items-center justify-center p-4 text-[11px] font-bold leading-tight group-hover:border-accent group-hover:bg-accent/5 transition-all duration-500">
                    {step.t}
                  </div>
                  <div className="text-[10px] text-white/40 leading-tight px-2">{step.d}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            <div className="bg-white/5 p-10 rounded-[2.5rem] border border-white/10">
              <h4 className="text-accent text-[10px] uppercase tracking-[0.4em] font-bold mb-8">메디컬 VIP 검진권</h4>
              <div className="grid gap-6">
                <div className="aspect-video bg-white/5 rounded-2xl border border-white/10 flex items-center justify-center overflow-hidden group relative">
                  <img src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/482e7b6a-168c-4d0d-b35d-0e2ff4014577_3840w.webp" className="w-full h-full object-cover opacity-50 group-hover:opacity-100 transition-opacity" alt="Voucher" />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                    <div className="text-[12px] font-bold tracking-[0.5em] text-white">VIP VOUCHER</div>
                  </div>
                </div>
                <div className="space-y-4">
                  <p className="text-[13px] text-white/60 leading-relaxed">
                    소상공인과 각 지역의 대표 기업 및 중소기업과 협력하여 검진권을 제공하며 특정 다수의 의료복지서비스 진행
                  </p>
                  <ul className="space-y-2 text-[11px] text-white/40">
                    <li>• 라이즈온의 기존 제휴병원을 연결하여 상호간의 협력</li>
                    <li>• 의료업체를 세분화하여 수많은 기업, 보험사까지 연계</li>
                    <li>• 기업과의 협력 및 체계적인 의료 서비스를 통해 환자들의 만족도를 높임</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="bg-white/5 p-10 rounded-[2.5rem] border border-white/10">
              <h4 className="text-accent text-[10px] uppercase tracking-[0.4em] font-bold mb-8">제휴 병원 인프라</h4>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { t: "프로그램 안내", img: "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/aa5ed4de-1a7e-4bb7-b0ea-1a4c511663df_1600w.webp" },
                  { t: "패키지 검진 제작", img: "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/1c6b6980-54e4-4d8c-9ff6-e09b844d7b01_3840w.webp" },
                  { t: "제휴 이벤트", img: "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/482e7b6a-168c-4d0d-b35d-0e2ff4014577_3840w.webp" },
                  { t: "의료혜택", img: "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/0dccab47-16b0-4716-9e1a-b97f124e3031_1600w.webp" }
                ].map((item, i) => (
                  <div key={i} className="group relative aspect-[3/4] bg-white/10 rounded-xl border border-white/5 flex items-center justify-center overflow-hidden">
                    <img src={item.img} className="w-full h-full object-cover opacity-30 group-hover:opacity-100 transition-opacity" alt={item.t} />
                    <div className="absolute inset-x-0 bottom-0 p-3 bg-black/60 backdrop-blur-sm translate-y-full group-hover:translate-y-0 transition-transform">
                      <div className="text-[10px] font-bold text-white text-center">{item.t}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (data.number === "02") { // Consulting
    return (
      <div className="space-y-16">
        <div className="bg-white/5 p-10 rounded-[2.5rem] border border-white/10 relative overflow-hidden">
          <img 
            src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/1c6b6980-54e4-4d8c-9ff6-e09b844d7b01_3840w.webp" 
            className="absolute inset-0 w-full h-full object-cover opacity-5 pointer-events-none"
            alt="Background"
          />
          <h4 className="text-accent text-[10px] uppercase tracking-[0.4em] font-bold mb-10 relative z-10">Data Marketing Flow</h4>
          <div className="relative z-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
              {["타 의료기관 리서치", "문제점 및 솔루션 제공", "홍보 전략 실행방안", "제안·실행·피드백"].map((step, i) => (
                <div key={i} className="relative group">
                  <div className="bg-[#0a0a0a] border border-white/10 p-6 md:p-8 rounded-3xl text-center hover:border-accent transition-all hover:-translate-y-1 h-full flex flex-col justify-center">
                    <div className="text-accent font-mono text-sm mb-3">STEP 0{i+1}</div>
                    <div className="text-base font-bold leading-tight">{step}</div>
                  </div>
                  {i < 3 && (
                    <div className="hidden lg:block absolute top-1/2 -right-3 z-20 text-accent/30 -translate-y-1/2">
                      <LucideArrowRight size={20} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="bg-white/5 p-10 rounded-[2.5rem] border border-white/10">
            <h4 className="text-accent text-[10px] uppercase tracking-[0.4em] font-bold mb-8">헤드헌팅 서비스</h4>
            <div className="space-y-8">
              <div className="aspect-video bg-white/5 rounded-2xl border border-white/10 overflow-hidden mb-8 group">
                <img 
                  src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/aa5ed4de-1a7e-4bb7-b0ea-1a4c511663df_1600w.webp" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  alt="Headhunting"
                />
              </div>
              <div className="flex justify-between items-end border-b border-white/10 pb-6">
                <div>
                  <div className="text-base font-bold mb-1">인재풀 확보</div>
                  <div className="text-[12px] text-white/40">방대하고 우수한 인재풀 확보</div>
                </div>
                <span className="text-sm font-mono text-accent">EXCELLENT</span>
              </div>
              <div className="flex justify-between items-end border-b border-white/10 pb-6">
                <div>
                  <div className="text-base font-bold mb-1">검증 프로세스</div>
                  <div className="text-[12px] text-white/40">엄격한 후보 검증 프로세스</div>
                </div>
                <span className="text-sm font-mono text-accent">STRICT</span>
              </div>
              <div className="flex justify-between items-end border-b border-white/10 pb-6">
                <div>
                  <div className="text-base font-bold mb-1">수수료 정책</div>
                  <div className="text-[12px] text-white/40">합리적인 수수료 책정</div>
                </div>
                <span className="text-sm font-mono text-accent">REASONABLE</span>
              </div>
            </div>
          </div>
          <div className="bg-white/5 p-10 rounded-[2.5rem] border border-white/10">
            <h4 className="text-accent text-[10px] uppercase tracking-[0.4em] font-bold mb-8">채용 성공 사례</h4>
            <div className="space-y-6">
              <div className="p-6 bg-white/5 rounded-2xl border border-white/5 hover:border-accent/30 transition-colors">
                <div className="text-sm font-bold mb-2 text-accent">해운대 병원</div>
                <div className="text-[13px] text-white/60 leading-relaxed">신규 피부과 개설 상담 전문가 채용으로 초기 안착 성공</div>
              </div>
              <div className="p-6 bg-white/5 rounded-2xl border border-white/5 hover:border-accent/30 transition-colors">
                <div className="text-sm font-bold mb-2 text-accent">강남 메디컬</div>
                <div className="text-[13px] text-white/60 leading-relaxed">기존 병원 상담실장 교체 채용으로 매출 30% 이상 상승</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (data.number === "03") { // Foreign Patients
    return (
      <div className="space-y-16">
        <div className="bg-white/5 p-10 rounded-[2.5rem] border border-white/10">
          <h4 className="text-accent text-[10px] uppercase tracking-[0.4em] font-bold mb-10">Global Marketing Channels</h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
            {[
              { t: "SNS 마케팅", d: "TikTok, X, Instagram" },
              { t: "인플루언서", d: "글로벌 협업 홍보" },
              { t: "언론보도", d: "해외 공신력 확보" },
              { t: "플랫폼 연계", d: "외국인 전용 제휴" },
              { t: "시술 상담", d: "SNS 통역 및 예약" }
            ].map((item, i) => (
              <div key={i} className="bg-white/5 p-4 md:p-6 rounded-3xl border border-white/10 text-center group hover:bg-accent/10 transition-all">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-white/10 rounded-2xl mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <LucideCheckCircle2 size={18} className="text-accent" />
                </div>
                <div className="text-[12px] md:text-[13px] font-bold mb-2">{item.t}</div>
                <div className="text-[10px] md:text-[11px] text-white/40 leading-tight">{item.d}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="bg-white/5 p-10 rounded-[2.5rem] border border-white/10">
            <h4 className="text-accent text-[10px] uppercase tracking-[0.4em] font-bold mb-8">의료 관광 특화 서비스</h4>
            <div className="grid gap-4">
              {[
                "의료복지 & 의료관광 플랫폼 서비스",
                "관광 및 숙박 예약 지원 (맞춤형)",
                "의료통역 코디네이터 상담 지원",
                "전문 통역안내사 담당 배정",
                "프리미엄 차량 이동 서비스",
                "회복 맞춤형 투어 프로그램"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-accent/20 transition-colors">
                  <div className="w-2 h-2 bg-accent rounded-full" />
                  <div className="text-sm text-white/70">{item}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white/5 p-10 rounded-[2.5rem] border border-white/10 flex flex-col justify-center items-center text-center">
            <div className="w-40 h-40 rounded-full border-2 border-accent/30 border-t-accent animate-spin-slow mb-10 flex items-center justify-center overflow-hidden">
              <img src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/aa5ed4de-1a7e-4bb7-b0ea-1a4c511663df_1600w.webp" className="w-full h-full object-cover grayscale" alt="Global" />
            </div>
            <div className="text-sm font-bold mb-3 tracking-[0.3em]">GLOBAL NETWORK</div>
            <div className="text-[10px] text-white/40 leading-relaxed max-w-[240px]">전 세계 어디서나 연결되는 라이즈온의 메디컬 네트워크</div>
          </div>
        </div>
      </div>
    );
  }

  if (data.number === "05") { // Healthcare
    return (
      <div className="space-y-16">
        <div className="bg-white/5 p-10 rounded-[2.5rem] border border-white/10">
          <h4 className="text-accent text-[10px] uppercase tracking-[0.4em] font-bold mb-10">Healthcare System</h4>
          <div className="grid gap-6">
            {[
              { t: "1:1 전담 CS팀 환자 케어", d: "일반 내원환자와 달리 전담 CS팀 응대 및 VIP 환자 케어 서비스 제공" },
              { t: "이동수단 지원 및 숙소 지원", d: "진료만을 위하여 타 지역에서 찾아오는 번거로움, 불편함 해소" },
              { t: "환자 전담 보험 보상, 변호인단 구축", d: "보상 처리, 미 지급처리에 대한 전문 변호인단 서비스 제공" },
              { t: "지속가능한 체계적인 사후관리 시스템", d: "단기성이 아닌 장기성으로 진료 후 체계적인 환자 관리 시스템" },
              { t: "라이즈온만의 VIP 무료검진", d: "원장님이 직접 검진보시는 여성/남성 VIP 무료검진" }
            ].map((item, i) => (
              <div key={i} className="bg-accent/5 border border-accent/20 p-8 rounded-3xl flex gap-8 items-center hover:bg-accent/10 transition-all hover:translate-x-2">
                <div className="w-14 h-14 rounded-2xl bg-accent/20 flex items-center justify-center text-accent font-bold text-xl shrink-0">
                  0{i + 1}
                </div>
                <div>
                  <div className="text-xl font-bold mb-2">{item.t}</div>
                  <div className="text-sm text-white/40 leading-relaxed">{item.d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white/5 p-10 rounded-[2.5rem] border border-white/10">
          <h4 className="text-accent text-[10px] uppercase tracking-[0.4em] font-bold mb-10">제휴병원 시스템 네트워크</h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
            {[
              { t: "안과/줄기세포", i: ["줄기세포", "노안교정", "라식/라섹", "안구건조증"] },
              { t: "건강검진/하지정맥", i: ["일반검진", "VIP검진", "하지정맥류 시술", "수술"] },
              { t: "여성/갑상선", i: ["근종/선근종", "하이푸/로봇수술", "질성형", "요실금"] },
              { t: "성형/피부과", i: ["기능코/눈매교정", "가슴성형", "보톡스/필러", "레이저/리프팅"] },
              { t: "비뇨기과/교통사고", i: ["전립선비대증", "남성수술", "교통사고 입원", "재활치료"] }
            ].map((col, i) => (
              <div key={i} className="space-y-4">
                <div className="bg-accent text-black text-[11px] md:text-[12px] font-black p-2 md:p-3 rounded-xl text-center uppercase tracking-widest leading-tight min-h-[40px] flex items-center justify-center">{col.t}</div>
                <div className="space-y-2">
                  {col.i.map((item, j) => (
                    <div key={j} className="bg-white/5 p-2 md:p-3 rounded-xl text-[11px] md:text-[12px] text-center text-white/60 border border-white/5 hover:border-white/20 transition-colors leading-tight">{item}</div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (data.number === "04") { // Tax
    return (
      <div className="space-y-16">
        <div className="bg-white/5 p-10 rounded-[2.5rem] border border-white/10 overflow-hidden">
          <h4 className="text-accent text-[10px] uppercase tracking-[0.4em] font-bold mb-10">병원 MSO 설립 절세 효과</h4>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="py-6 px-4 text-white/40 uppercase tracking-widest">과세표준</th>
                  <th className="py-6 px-4 text-white/40 uppercase tracking-widest">개인사업자 세율</th>
                  <th className="py-6 px-4 text-white/40 uppercase tracking-widest">법인 세율</th>
                </tr>
              </thead>
              <tbody className="text-white/80">
                <tr className="border-b border-white/5">
                  <td className="py-6 px-4">1,200만원 이하</td>
                  <td className="py-6 px-4">6%</td>
                  <td className="py-6 px-4 font-bold text-accent" rowSpan={3}>9% (2억 이하)</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="py-6 px-4">4,600만원 ~ 8,800만원</td>
                  <td className="py-6 px-4">24%</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="py-6 px-4">1.5억원 ~ 3억원</td>
                  <td className="py-6 px-4">38%</td>
                </tr>
                <tr>
                  <td className="py-6 px-4 font-black text-accent text-lg">10억원 초과</td>
                  <td className="py-6 px-4 font-black text-accent text-lg">45%</td>
                  <td className="py-6 px-4 font-black text-accent text-lg">24% (3,000억 초과)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="bg-white/5 p-10 rounded-[2.5rem] border border-white/10">
            <h4 className="text-accent text-[10px] uppercase tracking-[0.4em] font-bold mb-10">기금을 통한 절세</h4>
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="w-full md:flex-1 bg-white/5 p-6 rounded-3xl border border-white/10 text-center">
                <div className="text-sm font-bold mb-3">병원</div>
                <div className="text-[11px] text-white/40 leading-tight">출연금 전액<br />비용 인정</div>
              </div>
              <LucideArrowRight size={20} className="text-accent shrink-0 rotate-90 md:rotate-0" />
              <div className="w-full md:flex-1 bg-accent/10 p-6 rounded-3xl border border-accent/20 text-center">
                <div className="text-sm font-bold mb-3 text-accent">기금</div>
                <div className="text-[11px] text-white/40 leading-tight">출연 자산<br />전액 비과세</div>
              </div>
              <LucideArrowRight size={20} className="text-accent shrink-0 rotate-90 md:rotate-0" />
              <div className="w-full md:flex-1 bg-white/5 p-6 rounded-3xl border border-white/10 text-center">
                <div className="text-sm font-bold mb-3">근로자</div>
                <div className="text-[11px] text-white/40 leading-tight">소득세 및<br />4대보험 면제</div>
              </div>
            </div>
          </div>
          <div className="bg-white/5 p-10 rounded-[2.5rem] border border-white/10">
            <h4 className="text-accent text-[10px] uppercase tracking-[0.4em] font-bold mb-10">법무법인 한앤율 협업</h4>
            <div className="space-y-6">
              <div className="flex gap-6 items-start p-6 bg-white/5 rounded-3xl border border-white/5">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                  <LucideCheckCircle2 size={24} className="text-accent" />
                </div>
                <div>
                  <div className="text-base font-bold mb-2">보험 교육 지원</div>
                  <div className="text-[12px] text-white/40 leading-relaxed">직원 대상 실손 의료보험 대응 교육 및 민원 대응 방법 전수</div>
                </div>
              </div>
              <div className="flex gap-6 items-start p-6 bg-white/5 rounded-3xl border border-white/5">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                  <LucideCheckCircle2 size={24} className="text-accent" />
                </div>
                <div>
                  <div className="text-base font-bold mb-2">기대 효과</div>
                  <div className="text-[12px] text-white/40 leading-relaxed">병원 이미지 개선, 수익 증대, 환자 신뢰감 상승으로 이어지는 선순환</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      {data.sections && data.sections.map((section: any, idx: number) => (
        <div key={idx}>
          <h3 className="text-accent text-[10px] uppercase tracking-[0.3em] font-bold mb-8 flex items-center gap-4">
            <span className="w-8 h-px bg-accent" />
            {section.title}
          </h3>
          <ul className="grid gap-6">
            {section.items.map((item: string, i: number) => (
              <li key={i} className="flex items-start gap-4 text-white/80 group">
                <LucideCheckCircle2 size={18} className="text-accent/40 mt-1 group-hover:text-accent transition-colors shrink-0" />
                <span className="text-base font-light leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

const DetailModal = ({ isOpen, onClose, data }: { isOpen: boolean; onClose: () => void; data: any }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!data) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[1000] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4 md:p-10"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 50 }}
            className="bg-[#0a0a0a] w-full max-w-6xl max-h-[90vh] overflow-y-auto rounded-[2rem] border border-white/10 shadow-[0_0_100px_rgba(0,0,0,0.5)]"
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
          >
            <div className="sticky top-0 bg-[#0a0a0a]/90 backdrop-blur-xl p-6 md:px-16 md:py-10 flex justify-between items-center border-b border-white/5 z-30">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent font-mono text-xl">
                  {data.number}
                </div>
                <div>
                  <h2 className="text-2xl md:text-4xl font-display text-white tracking-tight">{data.title}</h2>
                  <div className="text-[10px] uppercase tracking-[0.3em] text-white/30 mt-1">Rise On Medical Solution</div>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="w-12 h-12 flex items-center justify-center bg-white/5 hover:bg-white/10 rounded-full transition-all text-white/50 hover:text-white border border-white/10"
              >
                <LucideX size={24} />
              </button>
            </div>

            <div className="p-6 md:p-16 space-y-20">
              {/* Header Info */}
              <div className="grid lg:grid-cols-[1fr_1fr] gap-12 md:gap-20 items-center">
                <div className="relative group overflow-hidden rounded-[2.5rem] border border-white/10 shadow-2xl">
                  <img 
                    src={data.image} 
                    className="w-full aspect-video object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105" 
                    alt={data.title} 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                </div>
                <div className="space-y-8">
                  <div className="inline-block px-4 py-1 bg-accent/10 border border-accent/20 rounded-full text-[10px] text-accent font-bold tracking-widest uppercase">
                    Overview
                  </div>
                  <h3 className="text-4xl md:text-6xl font-display text-white leading-tight">
                    {data.title}
                  </h3>
                  <p className="text-white/60 text-xl font-light leading-relaxed max-w-xl">
                    {data.description}
                  </p>
                  <div className="h-px w-full bg-white/10" />
                </div>
              </div>

              {/* Main Visual Content */}
              <div className="pt-10 border-t border-white/5">
                <VisualContent type={data.number} data={data} />
              </div>
            </div>

            <div className="p-10 border-t border-white/5 bg-white/[0.01] flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="flex gap-12">
                <div className="text-center">
                  <div className="text-accent text-xl font-bold">100%</div>
                  <div className="text-[8px] uppercase tracking-widest text-white/30 mt-1">Trust Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-accent text-xl font-bold">24/7</div>
                  <div className="text-[8px] uppercase tracking-widest text-white/30 mt-1">Support</div>
                </div>
                <div className="text-center">
                  <div className="text-accent text-xl font-bold">Global</div>
                  <div className="text-[8px] uppercase tracking-widest text-white/30 mt-1">Network</div>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="group px-12 py-5 bg-white text-black text-[10px] uppercase tracking-[0.3em] font-black rounded-full hover:bg-accent hover:text-white transition-all flex items-center gap-4"
              >
                CLOSE VIEW
                <LucideX size={14} className="group-hover:rotate-90 transition-transform" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const Card = ({ number, title, description, image, index, onOpenDetail }: any) => {
  const cardRef = useRef(null);

  return (
    <div className="card-item sticky top-[10vh] h-[80vh] w-full flex items-center justify-center mb-[5vh]">
      <div ref={cardRef} className="card-inner w-[92%] h-full bg-[#1a1a1a] border border-white/5 overflow-hidden grid md:grid-cols-[1fr_1.2fr] shadow-2xl">
        <div className="p-8 md:p-16 flex flex-col justify-between bg-[#1a1a1a] z-10 text-white">
          <div>
            <div className="text-5xl font-display mb-4 text-bg/20">{number}</div>
            <h3 className="text-3xl md:text-4xl font-bold tracking-tight">{title}</h3>
          </div>
          <div className="text-white/60 font-light text-sm md:text-base max-w-sm leading-relaxed">
            {description}
          </div>
          <button 
            onClick={onOpenDetail}
            className="group flex items-center gap-4 text-left uppercase tracking-[0.2em] text-[10px] border-b border-accent/40 pb-2 w-max hover:text-accent transition-colors"
          >
            자세히 보기
            <LucideArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        <div className="relative overflow-hidden h-full">
          <img 
            src={image} 
            className="w-full h-full object-cover transition-transform duration-1000 hover:scale-110" 
            alt={title} 
          />
        </div>
      </div>
    </div>
  );
};

const Portfolio = () => {
  const [selectedProject, setSelectedProject] = useState<any>(null);

  const projects = [
    {
      number: "01",
      title: "온·오프라인 마케팅",
      description: "온라인 광고부터 의료복지 검진권까지, 병원의 인지도를 높이고 환자 유입을 극대화하는 전방위적 마케팅을 실행합니다.",
      image: "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/0dccab47-16b0-4716-9e1a-b97f124e3031_1600w.webp",
      sections: [
        {
          title: "온라인 마케팅",
          items: ["인스타그램 & 유튜브 숏폼 마케팅", "네이버 블로그 브랜드 노출", "검색광고(파워링크) 최적화", "인플루언서 & 영상 마케팅 연계"]
        },
        {
          title: "오프라인 마케팅",
          items: ["상담/예약부터 치료 후 보험 보상까지 케어", "기업 제휴 메디컬 VIP 검진권 발행", "제휴병원 패키지 검진 및 이벤트 제작", "의료복지 서비스 연계를 통한 시너지 창출"]
        }
      ]
    },
    {
      number: "02",
      title: "병의원 운영 컨설팅",
      description: "데이터 마케팅, 병원 패키지 서비스 제안, 헤드헌팅을 통해 병원의 경영 효율성을 극대화하고 최적의 인재를 매칭합니다.",
      image: "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/952269bf-60f5-48dc-afce-13953bead1eb_1600w.webp",
      sections: [
        {
          title: "운영 컨설팅",
          items: ["Data Marketing 기반 홍보 전략 수립", "타 의료기관 사례 리서치 및 문제점 진단", "효과적인 광고 방안 및 콘텐츠 제안"]
        },
        {
          title: "헤드헌팅 & 채용",
          items: ["방대하고 우수한 인재풀 확보", "엄격한 후보자 검증 프로세스", "채용 의뢰부터 사후관리까지 전 과정 지원", "합리적인 수수료 및 장기 계약 우대"]
        }
      ]
    },
    {
      number: "03",
      title: "외국인 환자 유치",
      description: "글로벌 네트워크와 전문 통역, 관광 연계 서비스를 통해 외국인 환자들에게 최상의 메디컬 투어 경험을 제공합니다.",
      image: "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/aa5ed4de-1a7e-4bb7-b0ea-1a4c511663df_1600w.webp",
      sections: [
        {
          title: "글로벌 마케팅",
          items: ["글로벌 SNS(TikTok, X 등) 바이럴 마케팅", "외국인 인플루언서 협업 홍보", "해외 언론보도 및 브랜드 이미지 상승", "외국인 전용 플랫폼 제휴 홍보"]
        },
        {
          title: "환자 케어 서비스",
          items: ["전문 의료통역 코디네이터 상담 지원", "프리미엄 차량 이동 및 숙박 예약 지원", "회복 상태에 따른 맞춤형 투어 프로그램", "전문 통역안내사 1:1 동행 서비스"]
        }
      ]
    },
    {
      number: "04",
      title: "절세 및 법률 서비스",
      description: "전문가 그룹을 통해 병의원 운영에 필수적인 세무 절세 전략과 보험 법률 자문 서비스를 제공합니다.",
      image: "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/1c6b6980-54e4-4d8c-9ff6-e09b844d7b01_3840w.webp",
      sections: [
        {
          title: "절세 컨설팅",
          items: ["병원 MSO 설립을 통한 경영 효율 및 절세", "CSO 설립을 통한 제약영업 비용 절감", "사내근로복지기금 활용 절세 전략", "4대 보험료 및 소득세 감면 솔루션"]
        },
        {
          title: "법률 및 보험 자문",
          items: ["보험전문 변호사 & 손해사정사 협업 (한앤율)", "병원 직원 대상 실손 보험 교육 지원", "환자 보험 분쟁 자문 및 민원 대응", "병원 수익 증대 및 신뢰도 향상 전략"]
        }
      ]
    },
    {
      number: "05",
      title: "헬스케어 시스템",
      description: "1:1 전담 CS팀의 환자 케어와 체계적인 사후관리, 검진 시스템을 통해 지속 가능한 의료 서비스를 완성합니다.",
      image: "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/482e7b6a-168c-4d0d-b35d-0e2ff4014577_3840w.webp",
      sections: [
        {
          title: "케어 시스템",
          items: ["1:1 전담 CS팀의 밀착 환자 케어", "이동수단 및 시술 맞춤형 숙소 지원", "환자 전담 보험 보상 및 변호인단 구축", "지속가능한 체계적인 사후관리 시스템", "라이즈온 VIP 무료검진"]
        },
        {
          title: "제휴 네트워크",
          items: ["안과/줄기세포 (노안, 라식, 건조증)", "건강검진 & 하지정맥류 수술", "여성/갑상선 (근종 하이푸, 질성형)", "성형/피부과 (눈매교정, 가슴성형, 쁘띠)", "비뇨기과 & 교통사고 입원 치료"]
        }
      ]
    }
  ];

  return (
    <section className="bg-dark py-20 text-white">
      <div className="text-center mb-20 px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[10px] uppercase tracking-[0.4em] mb-4 opacity-40 font-bold"
        >
          CORE SERVICES
        </motion.div>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-display text-5xl md:text-8xl"
        >
          SOLUTIONS
        </motion.h2>
      </div>
      <div className="max-w-[1400px] mx-auto px-4">
        {projects.map((project, i) => (
          <Card 
            key={i} 
            {...project} 
            index={i} 
            onOpenDetail={() => setSelectedProject(project)}
          />
        ))}
      </div>

      <DetailModal 
        isOpen={!!selectedProject} 
        onClose={() => setSelectedProject(null)} 
        data={selectedProject} 
      />
    </section>
  );
};

const FinalSection = () => {
  return (
    <section className="py-48 bg-bg text-center flex flex-col items-center justify-center relative z-10 px-6">
      <motion.h2 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-display text-3xl md:text-6xl mb-10"
      >
        의료의 미래를 제시하다
      </motion.h2>
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="max-w-2xl text-dark/60 font-light mb-16 leading-relaxed text-lg"
      >
        라이즈온은 단순한 컨설팅을 넘어, 병원과 환자 모두가 만족할 수 있는 
        지속 가능한 의료 생태계를 구축합니다. 우리는 더 밝은 의료의 미래를 함께 만듭니다.
      </motion.div>
      <div className="h-24 w-px bg-accent/30" />
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="fixed bottom-0 left-0 w-full h-screen z-0 bg-[#0a0a0a] text-white flex flex-col items-center justify-center overflow-hidden">
      <div className="relative z-10 text-center px-6">
        <div className="text-[10px] uppercase tracking-[0.5em] mb-6 text-white/40 font-bold">미래 의료의 동반자</div>
        <a 
          href="mailto:lozy211@google.com" 
          className="font-display text-[8vw] md:text-[10vw] leading-none hover:text-accent transition-colors block"
        >
          CONTACT US
        </a>
        <div className="flex flex-col md:flex-row justify-center gap-6 md:gap-16 mt-16 text-[10px] uppercase tracking-[0.3em] text-white/40 font-semibold">
          <div>T. 010-8975-0460</div>
          <div>E. lozy211@google.com</div>
          <a href="#" className="hover:text-white transition-colors underline underline-offset-4">Brochure Download</a>
        </div>
        <div className="mt-24 text-[9px] text-white/20 tracking-widest">
          © 2025 RISE ON MEDICAL CARE. ALL RIGHTS RESERVED.
        </div>
      </div>
      <img 
        src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/1c6b6980-54e4-4d8c-9ff6-e09b844d7b01_3840w.webp" 
        className="absolute inset-0 w-full h-full object-cover opacity-10 pointer-events-none"
        alt="Footer Background"
      />
    </footer>
  );
};

// --- Main App ---

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // GSAP ScrollTrigger for Card Stacking and Footer Reveal
    const cards = gsap.utils.toArray('.card-inner') as HTMLElement[];
    cards.forEach((card: any, i: number) => {
      const nextCard = cards[i + 1];
      if (nextCard) {
        gsap.to(card, {
          scale: 0.9,
          opacity: 0.4,
          ease: "none",
          scrollTrigger: {
            trigger: nextCard,
            start: "top bottom",
            end: "top 10vh",
            scrub: true
          }
        });
      }
    });

    return () => {
      lenis.destroy();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [isLoading]);

  return (
    <div className="relative">
      <div className="noise-overlay" />
      
      <AnimatePresence>
        {isLoading && <Preloader onComplete={() => setIsLoading(false)} key="loader" />}
      </AnimatePresence>

      <Navbar onMenuOpen={() => setIsMenuOpen(true)} />
      <MenuOverlay isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      <main className="relative z-10 bg-bg mb-[100vh] shadow-[0_50px_100px_rgba(0,0,0,0.3)]">
        <Hero />
        <Intro />
        <Portfolio />
        <FinalSection />
      </main>

      <Footer />
    </div>
  );
}
