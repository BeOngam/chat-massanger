import { useEffect, useRef, useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { Link } from "react-router-dom";
import {
  MessageSquare, Zap, Users, Shield, Bell,
  Send, ArrowRight, ChevronRight, Circle,
  Image, Smile, Lock
} from "lucide-react";

/* ── reveal on scroll ── */
const useReveal = (threshold = 0.15) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
};

/* ── animated chat bubble ── */
const Bubble = ({ text, own, delay, avatar }) => (
  <div
    className={`flex items-end gap-2 ${own ? "justify-end" : "justify-start"}`}
    style={{ animation: `msgPop 0.4s ease ${delay} both`, opacity: 0 }}
  >
    {!own && (
      <div className="size-6 rounded-full bg-gradient-to-br from-yellow-500 to-amber-600 flex items-center justify-center shrink-0 mb-0.5 shadow-md shadow-yellow-500/20">
        <span className="text-[9px] font-black text-black">C</span>
      </div>
    )}
    <div className={`px-4 py-2 rounded-2xl text-xs shadow-lg max-w-[78%] ${
      own
        ? "bg-gradient-to-br from-yellow-500 to-amber-600 text-black font-semibold rounded-br-sm"
        : "bg-zinc-800/90 text-zinc-100 border border-zinc-700/50 rounded-bl-sm"
    }`}>
      {text}
    </div>
    {own && (
      <div className="size-6 rounded-full bg-zinc-700 overflow-hidden shrink-0 mb-0.5 border border-zinc-600">
        <img src="/avatar.png" alt="" className="w-full h-full object-cover" />
      </div>
    )}
  </div>
);

/* ── feature card ── */
const FeatureCard = ({ icon: Icon, title, desc, delay, visible, accent }) => (
  <div
    className="group relative bg-zinc-950 border border-zinc-800 rounded-2xl p-6 overflow-hidden cursor-default"
    style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(36px)",
      transition: `opacity 0.55s ease ${delay}, transform 0.55s ease ${delay}`,
    }}
  >
    {/* hover bg sweep */}
    <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/0 via-yellow-500/0 to-yellow-500/0 group-hover:from-yellow-500/4 group-hover:to-amber-600/4 transition-all duration-500" />
    {/* top edge accent */}
    <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-yellow-500/0 group-hover:via-yellow-500/40 to-transparent transition-all duration-500" />

    <div className="relative z-10">
      <div className="size-11 rounded-xl bg-zinc-900 border border-zinc-800 group-hover:border-yellow-500/30 flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-yellow-500/10">
        <Icon className="size-5 text-yellow-500" />
      </div>
      <h3 className="text-white font-bold text-base mb-1.5 group-hover:text-yellow-50 transition-colors">{title}</h3>
      <p className="text-zinc-600 text-sm leading-relaxed group-hover:text-zinc-500 transition-colors">{desc}</p>
    </div>
  </div>
);

/* ════════════════════════════════════════ */
const LandingPage = () => {
  const { onlineUsers } = useAuthStore();
  const canvasRef = useRef(null);
  const [featRef, featVisible] = useReveal();
  const [statsRef, statsVisible] = useReveal();
  const [ctaRef, ctaVisible] = useReveal();
  const [typedText, setTypedText] = useState("");

  const headline = "Talk fast.";
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setTypedText(headline.slice(0, i + 1));
      i++;
      if (i >= headline.length) clearInterval(interval);
    }, 80);
    return () => clearInterval(interval);
  }, []);

  /* canvas particle web */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const nodes = Array.from({ length: 28 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      r: 1.5 + Math.random() * 1.5,
    }));

    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      /* connections */
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            ctx.strokeStyle = `rgba(234,179,8,${0.06 * (1 - dist / 130)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }
      /* nodes */
      nodes.forEach((n) => {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(234,179,8,0.15)";
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  const messages = [
    { text: "Hey! Chatty looks 🔥", own: false, delay: "0.3s" },
    { text: "Right? Real-time is so smooth ⚡", own: true, delay: "0.85s" },
    { text: "Secure and instant 🔒", own: false, delay: "1.4s" },
    { text: "Let's build something together!", own: true, delay: "1.95s" },
  ];

  const features = [
    { icon: Zap, title: "Real-time", desc: "Instant delivery via Socket.io. Messages arrive before you blink." },
    { icon: Shield, title: "JWT Auth", desc: "HTTP-only cookies. XSS-proof. Your session, your control." },
    { icon: Users, title: "Presence", desc: "Live online indicators. Know exactly who's ready to chat." },
    { icon: Image, title: "Media", desc: "Drag and drop images. Cloudinary-powered, blazing fast uploads." },
    { icon: Bell, title: "Notifications", desc: "Desktop alerts and sound notifications so you never miss a beat." },
    { icon: Lock, title: "Private", desc: "Hide your online status. You control who sees your presence." },
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">

      <style>{`
        @keyframes msgPop {
          from { opacity: 0; transform: translateY(10px) scale(0.96); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes float {
          0%,100% { transform: translateY(0) rotate(-1deg); }
          50%      { transform: translateY(-14px) rotate(1deg); }
        }
        @keyframes pulseRing {
          0%   { transform: scale(1); opacity: 0.35; }
          100% { transform: scale(2.4); opacity: 0; }
        }
        @keyframes ticker {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes scanline {
          0%   { top: -20%; }
          100% { top: 110%; }
        }
        @keyframes heroUp {
          from { opacity:0; transform: translateY(28px); }
          to   { opacity:1; transform: translateY(0); }
        }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes dotBounce {
          0%,80%,100% { transform: translateY(0); }
          40%          { transform: translateY(-5px); }
        }

        .float-mock  { animation: float 5s ease-in-out infinite; }
        .pulse-ring  { animation: pulseRing 2.4s ease-out infinite; }
        .pulse-ring2 { animation: pulseRing 2.4s ease-out 0.9s infinite; }
        .ticker-roll { animation: ticker 20s linear infinite; }
        .scanline    { animation: scanline 9s linear infinite; position:absolute; width:100%; height:40px;
                       background: linear-gradient(transparent, rgba(234,179,8,0.03), transparent); pointer-events:none; }
        .h1 { animation: heroUp 0.65s ease 0.05s both; }
        .h2 { animation: heroUp 0.65s ease 0.2s both; }
        .h3 { animation: heroUp 0.65s ease 0.35s both; }
        .h4 { animation: heroUp 0.65s ease 0.5s both; }
        .h5 { animation: heroUp 0.65s ease 0.65s both; }
        .cursor { animation: blink 1s step-end infinite; }
        .dot-bounce { animation: dotBounce 1.2s ease-in-out infinite; }

        .grid-bg {
          background-image: radial-gradient(circle at 1.5px 1.5px, rgba(234,179,8,0.05) 1px, transparent 1px);
          background-size: 30px 30px;
        }
      `}</style>

      {/* ══════════ HERO ══════════ */}
      <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
        <div className="grid-bg absolute inset-0 opacity-60" />
        <div className="scanline" />

        {/* glow orbs */}
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[400px] bg-yellow-500/6 rounded-full filter blur-[140px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/3 w-[300px] h-[300px] bg-amber-700/5 rounded-full filter blur-[100px] pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">

            {/* ── copy ── */}
            <div className="space-y-8">

              {/* badge */}
              <div className="h1 inline-flex items-center gap-2 bg-yellow-500/8 border border-yellow-500/15 rounded-full px-4 py-1.5 backdrop-blur-sm">
                <span className="relative flex size-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-yellow-500" />
                </span>
                <span className="text-yellow-500/80 text-[11px] font-semibold tracking-[0.2em] uppercase">
                  {onlineUsers.length} users online right now
                </span>
              </div>

              {/* headline */}
              <div className="h2 space-y-1">
                <div className="text-6xl lg:text-7xl font-black leading-none tracking-tight">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-500">
                    {typedText}
                  </span>
                  <span className="cursor text-yellow-500 ml-1">|</span>
                </div>
                <div className="text-6xl lg:text-7xl font-black leading-none tracking-tight text-white">
                  Connect<span className="text-yellow-500">.</span>
                </div>
              </div>

              <p className="h3 text-zinc-500 text-lg leading-relaxed max-w-md">
                A real-time chat app built for speed, security, and simplicity.
                No bloat — just pure instant conversation.
              </p>

              {/* CTA */}
              <div className="h4 flex flex-wrap gap-3">
                <Link
                  to="/signup"
                  className="group flex items-center gap-2.5 bg-gradient-to-r from-yellow-500 to-amber-600 text-black font-bold px-7 py-3.5 rounded-xl hover:from-yellow-400 hover:to-amber-500 transition-all duration-200 shadow-xl shadow-yellow-500/20 hover:shadow-yellow-500/35 hover:scale-[1.03] text-sm"
                >
                  Get Started — It's Free
                  <Zap className="size-4 fill-black transition-transform group-hover:rotate-12" />
                </Link>
                <Link
                  to="/login"
                  className="flex items-center gap-1.5 text-zinc-500 hover:text-yellow-500 font-medium px-5 py-3.5 border border-zinc-800 hover:border-yellow-500/30 rounded-xl transition-all duration-200 text-sm"
                >
                  Sign in
                  <ArrowRight className="size-4" />
                </Link>
              </div>

              {/* micro stats */}
              <div className="h5 flex items-center gap-8 pt-1">
                {[
                  { v: "< 50ms", l: "latency" },
                  { v: "E2E", l: "encrypted" },
                  { v: "99.9%", l: "uptime" },
                ].map(({ v, l }) => (
                  <div key={l}>
                    <div className="text-yellow-500 font-black text-xl">{v}</div>
                    <div className="text-zinc-700 text-[10px] uppercase tracking-widest mt-0.5">{l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* ── chat mockup ── */}
            <div className="relative flex justify-center lg:justify-end">
              <div className="absolute inset-0 bg-yellow-500/5 rounded-3xl filter blur-3xl scale-110 pointer-events-none" />

              {/* pulse rings behind avatar */}
              <div className="absolute top-8 left-8 size-10 rounded-full border border-yellow-500/30 pulse-ring" />
              <div className="absolute top-8 left-8 size-10 rounded-full border border-yellow-500/20 pulse-ring2" />

              <div className="relative w-full max-w-[340px] float-mock">
                {/* phone */}
                <div className="bg-zinc-900/95 border border-zinc-700/50 rounded-[28px] overflow-hidden shadow-2xl shadow-black/70 backdrop-blur">

                  {/* notch bar */}
                  <div className="bg-black flex items-center justify-between px-5 pt-3 pb-2">
                    <div className="flex gap-1.5">
                      <div className="size-2.5 rounded-full bg-red-500/70" />
                      <div className="size-2.5 rounded-full bg-yellow-500/70" />
                      <div className="size-2.5 rounded-full bg-green-500/70" />
                    </div>
                    <div className="bg-zinc-800 rounded-full px-3 py-0.5 text-[9px] text-zinc-500 flex items-center gap-1">
                      <div className="size-1.5 rounded-full bg-green-500 animate-pulse" />
                      chatty.app
                    </div>
                  </div>

                  {/* chat header */}
                  <div className="bg-zinc-950 border-b border-zinc-800/60 px-4 py-3 flex items-center gap-3">
                    <div className="relative">
                      <div className="size-9 rounded-full bg-gradient-to-br from-yellow-500 to-amber-600 flex items-center justify-center shadow-lg shadow-yellow-500/25">
                        <span className="text-xs font-black text-black">C</span>
                      </div>
                      <div className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full bg-green-500 border-2 border-zinc-950" />
                    </div>
                    <div>
                      <p className="text-white text-xs font-bold">Chatty Bot</p>
                      <p className="text-green-400 text-[10px] flex items-center gap-1">
                        <Circle className="size-1.5 fill-green-400" /> Online now
                      </p>
                    </div>
                    <div className="ml-auto">
                      <Zap className="size-4 text-yellow-500/40" />
                    </div>
                  </div>

                  {/* messages */}
                  <div className="bg-zinc-950/90 px-4 py-4 space-y-3 min-h-[240px]">
                    {messages.map((m, i) => <Bubble key={i} {...m} />)}

                    {/* typing dots */}
                    <div
                      className="flex items-end gap-2"
                      style={{ animation: "msgPop 0.4s ease 2.5s both", opacity: 0 }}
                    >
                      <div className="size-6 rounded-full bg-gradient-to-br from-yellow-500 to-amber-600 flex items-center justify-center shrink-0">
                        <span className="text-[9px] font-black text-black">C</span>
                      </div>
                      <div className="bg-zinc-800/90 border border-zinc-700/50 rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1.5 items-center">
                        {[0, 0.18, 0.36].map((d, i) => (
                          <div key={i} className="size-1.5 rounded-full bg-zinc-400 dot-bounce" style={{ animationDelay: `${d}s` }} />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* input */}
                  <div className="bg-black border-t border-zinc-800/60 px-4 py-3 flex items-center gap-2.5">
                    <Smile className="size-4 text-zinc-700 shrink-0" />
                    <div className="flex-1 bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-1.5 text-[11px] text-zinc-600 flex items-center">
                      Message Chatty Bot...
                    </div>
                    <div className="size-7 rounded-xl bg-gradient-to-br from-yellow-500 to-amber-600 flex items-center justify-center shadow-md shadow-yellow-500/20">
                      <Send className="size-3 text-black" />
                    </div>
                  </div>
                </div>

                {/* floating badges */}
                <div
                  className="absolute -top-5 -right-5 bg-gradient-to-br from-yellow-500 to-amber-600 text-black text-[11px] font-black px-3 py-1.5 rounded-full shadow-xl shadow-yellow-500/30"
                  style={{ animation: "float 3.5s ease-in-out 0.5s infinite" }}
                >
                  ⚡ 4 new msgs
                </div>
                <div
                  className="absolute -bottom-4 -left-4 bg-zinc-900 border border-zinc-700 text-zinc-300 text-[10px] font-medium px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5"
                  style={{ animation: "float 4s ease-in-out 1s infinite" }}
                >
                  <div className="size-1.5 rounded-full bg-green-500 animate-pulse" />
                  End-to-end secured
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 w-full h-40 bg-gradient-to-t from-black to-transparent pointer-events-none" />
      </section>

      {/* ══════════ TICKER ══════════ */}
      <div className="border-y border-yellow-500/8 bg-yellow-500/3 py-3 overflow-hidden">
        <div className="ticker-roll flex whitespace-nowrap">
          {Array(2).fill(null).map((_, ri) => (
            <div key={ri} className="flex shrink-0">
              {["Socket.io Powered","JWT Auth","Cloudinary Media","Real-time Presence","End-to-end Secure","Instant Delivery","Zero Latency","Open Source"].map((t, i) => (
                <span key={i} className="inline-flex items-center gap-3 px-10 text-yellow-500/35 text-[11px] font-semibold uppercase tracking-widest">
                  <Zap className="size-3 fill-yellow-500/20 shrink-0" />{t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ══════════ FEATURES ══════════ */}
      <section className="py-32 px-6 relative">
        <div className="grid-bg absolute inset-0 opacity-40" />
        <div className="container mx-auto max-w-5xl relative z-10">
          <div
            ref={featRef}
            className="text-center mb-16 transition-all duration-700"
            style={{ opacity: featVisible ? 1 : 0, transform: featVisible ? "none" : "translateY(24px)" }}
          >
            <p className="text-yellow-500/60 text-[11px] font-bold uppercase tracking-[0.35em] mb-4">Why Chatty</p>
            <h2 className="text-4xl lg:text-5xl font-black">
              <span className="text-white">Built different.</span><br />
              <span className="text-zinc-600 font-light text-3xl">Designed for humans.</span>
            </h2>
            <div className="w-12 h-1 bg-gradient-to-r from-yellow-500 to-amber-600 mx-auto mt-6 rounded-full" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((f, i) => (
              <FeatureCard key={i} {...f} delay={`${i * 0.09}s`} visible={featVisible} />
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ STATS ══════════ */}
      <section className="py-20 px-6">
        <div ref={statsRef} className="container mx-auto max-w-4xl">
          <div
            className="relative bg-zinc-950 border border-zinc-800 rounded-3xl p-12 overflow-hidden transition-all duration-700 hover:border-yellow-500/15"
            style={{ opacity: statsVisible ? 1 : 0, transform: statsVisible ? "none" : "translateY(30px)" }}
          >
            <div className="absolute top-0 right-0 w-72 h-72 bg-yellow-500/4 rounded-full filter blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-amber-600/3 rounded-full filter blur-2xl pointer-events-none" />
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-yellow-500/20 to-transparent" />

            <div className="relative z-10 grid sm:grid-cols-3 gap-12 text-center">
              {[
                { v: "10K+", l: "Messages Sent", icon: MessageSquare },
                { v: "500+", l: "Active Users", icon: Users },
                { v: "99.9%", l: "Uptime", icon: Zap },
              ].map(({ v, l, icon: Icon }, i) => (
                <div
                  key={i}
                  style={{ opacity: statsVisible ? 1 : 0, transform: statsVisible ? "none" : "translateY(20px)", transition: `all 0.5s ease ${0.1 + i * 0.12}s` }}
                >
                  <Icon className="size-5 text-yellow-500/50 mx-auto mb-3" />
                  <div className="text-5xl font-black text-white mb-1 tracking-tight">{v}</div>
                  <div className="text-zinc-600 text-xs uppercase tracking-widest">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ BOTTOM CTA ══════════ */}
      <section className="py-28 px-6 text-center relative overflow-hidden">
        <div
          ref={ctaRef}
          className="relative z-10 max-w-lg mx-auto space-y-7 transition-all duration-700"
          style={{ opacity: ctaVisible ? 1 : 0, transform: ctaVisible ? "none" : "translateY(30px)" }}
        >
          <div className="inline-flex items-center gap-2 bg-yellow-500/8 border border-yellow-500/15 rounded-full px-4 py-1.5">
            <Zap className="size-3 text-yellow-500 fill-yellow-500" />
            <span className="text-yellow-500/70 text-[11px] font-semibold uppercase tracking-widest">Free forever</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-white leading-tight">
            Ready to start<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-500">chatting?</span>
          </h2>
          <p className="text-zinc-600 text-base">No credit card. No setup. Just sign up and start talking.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/signup"
              className="group flex items-center justify-center gap-2 bg-gradient-to-r from-yellow-500 to-amber-600 text-black font-bold px-8 py-4 rounded-xl hover:from-yellow-400 hover:to-amber-500 transition-all duration-200 shadow-xl shadow-yellow-500/20 hover:shadow-yellow-500/35 hover:scale-[1.03]"
            >
              Create Free Account
              <Zap className="size-4 fill-black group-hover:rotate-12 transition-transform" />
            </Link>
            <Link
              to="/login"
              className="flex items-center justify-center gap-1.5 text-zinc-500 hover:text-white border border-zinc-800 hover:border-zinc-700 px-8 py-4 rounded-xl transition-all duration-200"
            >
              Already have an account?
              <ChevronRight className="size-4" />
            </Link>
          </div>
        </div>

        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-yellow-500/2 to-transparent pointer-events-none" />
      </section>

      {/* ══════════ FOOTER ══════════ */}
      <footer className="border-t border-zinc-900 py-8 px-6">
        <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="size-8 rounded-xl bg-gradient-to-br from-yellow-500 to-amber-600 flex items-center justify-center shadow-lg shadow-yellow-500/20">
              <MessageSquare className="size-4 text-black" />
            </div>
            <span className="text-white font-black text-lg">Chatty<span className="text-yellow-500">.</span></span>
          </div>
          <p className="text-zinc-800 text-xs">
            Built with <span className="text-yellow-500/60">⚡</span> by{" "}
            <span className="text-zinc-600 hover:text-zinc-400 transition-colors cursor-pointer">@BeOngam</span>
          </p>
          <div className="flex gap-5 text-zinc-700 text-xs">
            <Link to="/login" className="hover:text-yellow-500 transition-colors">Login</Link>
            <Link to="/signup" className="hover:text-yellow-500 transition-colors">Sign Up</Link>
            <Link to="/settings" className="hover:text-yellow-500 transition-colors">Settings</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
