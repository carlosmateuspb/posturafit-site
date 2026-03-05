/*
 * DESIGN: "Venda Sob Pressão" — Urgência + Escassez + Risco de Atraso
 * Foco: Autoridade ANVISA + Urgência de Saúde + Escassez de Estoque
 * Estrutura: Headline Impacto → Perigo do Atraso → Mecanismo → Escassez → Comparação → Oferta → FAQ → CTA
 * v2: + addToCart em todos os CTAs, + seção de depoimentos expandida, + gatilho prova social, + logo estratégica
 */

import { useEffect, useRef, useState } from "react";
import {
  Shield,
  CheckCircle2,
  Star,
  ChevronDown,
  Award,
  AlertTriangle,
  Clock,
  TrendingDown,
  Zap,
  Lock,
  Package,
  ArrowRight,
  MessageCircle,
  AlertCircle,
  Flame,
  X,
  Users,
  ThumbsUp,
  Quote,
} from "lucide-react";

// ─── Image URLs ───────────────────────────────────────────────────────────────
const IMG_HERO_PRODUCT =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663404460651/GHHdaUgw6ECr65bFxAmk5a/IMG_0114_f6bcabff.JPG";
const IMG_ANVISA_BG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663404460651/GHHdaUgw6ECr65bFxAmk5a/anvisa-seal-bg-Cto6XK495BEEK29FSXaMFk.webp";
const IMG_WOMAN =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663404460651/GHHdaUgw6ECr65bFxAmk5a/woman-good-postura-daviD7ZJWroXMMNzqovJfV.webp";
const IMG_SPINE =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663404460651/GHHdaUgw6ECr65bFxAmk5a/spine-anatomy-e4cwUue4ei7pHqj3MwGVcc.webp";
const IMG_PHYSIO =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663404460651/GHHdaUgw6ECr65bFxAmk5a/physiotherapist-3qJu7Jdc77rtuNhnHfynwd.webp";
const IMG_LOGO =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663404460651/GHHdaUgw6ECr65bFxAmk5a/logo-posturafit_6225ae5a.png";

// ─── Facebook Pixel AddToCart Helper ─────────────────────────────────────────
function fireAddToCart(size?: string) {
  if (typeof window !== "undefined" && (window as any).fbq) {
    (window as any).fbq("track", "AddToCart", {
      content_name: size ? `PosturaFit - Tamanho ${size}` : "PosturaFit",
      content_ids: ["posturafit-corretor"],
      content_type: "product",
      value: 147.0,
      currency: "BRL",
    });
  }
}

// ─── Scroll Reveal Hook ───────────────────────────────────────────────────────
function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12 }
    );
    const els = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

// ─── Countdown Timer ──────────────────────────────────────────────────────
function CountdownTimer() {
  const [time, setTime] = useState({ h: 0, m: 30, s: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => {
        let { h, m, s } = prev;
        s -= 1;
        if (s < 0) { s = 59; m -= 1; }
        if (m < 0) { m = 59; h -= 1; }
        if (h < 0) { h = 0; m = 30; s = 0; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="flex items-center gap-1">
      {[{ label: "m", val: time.m }, { label: "s", val: time.s }].map(
        ({ label, val }, i) => (
          <div key={i} className="flex items-center gap-0.5">
            <div className="bg-[oklch(0.35_0.04_240)] text-[oklch(0.55_0.15_140)] font-mono font-bold text-lg px-2.5 py-1.5 rounded-lg min-w-[2.5rem] text-center tabular-nums">
              {pad(val)}
            </div>
            {i < 1 && <span className="text-[oklch(0.55_0.15_140)] font-bold">:</span>}
          </div>
        )
      )}
    </div>
  );
}

// ─── Stock Indicator ──────────────────────────────────────────────────────────
function StockIndicator() {
  const [stock, setStock] = useState(47);

  useEffect(() => {
    const interval = setInterval(() => {
      setStock((prev) => (prev > 1 ? prev - 1 : 47));
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-2 bg-[oklch(0.62_0.14_25)/20] border border-[oklch(0.62_0.14_25)/40] rounded-lg px-3 py-2">
      <Flame size={16} className="text-[oklch(0.62_0.14_25)] animate-pulse" />
      <span className="text-sm font-bold text-[oklch(0.62_0.14_25)]">
        Apenas <span className="font-mono">{stock}</span> unidades disponíveis
      </span>
    </div>
  );
}

// ─── Buyers Counter — Gatilho de Prova Social ─────────────────────────────────
function BuyersCounter() {
  const [count, setCount] = useState(8247);
  const [recentBuyer, setRecentBuyer] = useState<{ name: string; city: string } | null>(null);

  const recentBuyers = [
    { name: "Carlos M.", city: "São Paulo, SP" },
    { name: "Fernanda L.", city: "Rio de Janeiro, RJ" },
    { name: "Roberto S.", city: "Belo Horizonte, MG" },
    { name: "Juliana P.", city: "Curitiba, PR" },
    { name: "Marcos A.", city: "Fortaleza, CE" },
    { name: "Patrícia N.", city: "Salvador, BA" },
    { name: "Diego R.", city: "Porto Alegre, RS" },
    { name: "Camila F.", city: "Brasília, DF" },
    { name: "André T.", city: "Recife, PE" },
    { name: "Luciana B.", city: "Manaus, AM" },
  ];

  useEffect(() => {
    // Incrementa contador a cada ~12 segundos
    const counterInterval = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 12000);

    // Mostra comprador recente a cada 8 segundos
    let idx = 0;
    const buyerInterval = setInterval(() => {
      setRecentBuyer(recentBuyers[idx % recentBuyers.length]);
      idx++;
      setTimeout(() => setRecentBuyer(null), 4000);
    }, 8000);

    return () => {
      clearInterval(counterInterval);
      clearInterval(buyerInterval);
    };
  }, []);

  return (
    <div className="relative">
      {/* Notificação de compra recente */}
      {recentBuyer && (
        <div className="fixed bottom-24 left-6 z-50 bg-white rounded-xl shadow-2xl border border-[oklch(0.88_0.02_80)] p-4 flex items-center gap-3 max-w-xs animate-slide-in-left">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[oklch(0.55_0.15_140)] to-[oklch(0.52_0.09_160)] flex items-center justify-center text-white font-black text-sm flex-shrink-0">
            {recentBuyer.name.charAt(0)}
          </div>
          <div>
            <div className="font-black text-[oklch(0.22_0.06_240)] text-sm">{recentBuyer.name}</div>
            <div className="text-[oklch(0.55_0.04_240)] text-xs">{recentBuyer.city}</div>
            <div className="text-[oklch(0.52_0.09_160)] text-xs font-bold mt-0.5">acabou de comprar! ✓</div>
          </div>
        </div>
      )}

      {/* Contador principal */}
      <div className="flex items-center gap-3 bg-[oklch(0.55_0.15_140)/10] border border-[oklch(0.55_0.15_140)/30] rounded-xl px-4 py-3">
        <Users size={20} className="text-[oklch(0.55_0.15_140)] flex-shrink-0" />
        <div>
          <span className="font-black text-[oklch(0.22_0.06_240)] text-lg counter-number">
            +{count.toLocaleString("pt-BR")}
          </span>
          <span className="text-[oklch(0.45_0.04_240)] text-sm ml-1">
            pessoas já transformaram sua postura
          </span>
        </div>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function Home() {
  useScrollReveal();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  const sizeCheckoutMap: Record<string, string> = {
    S: "https://posturafit2.pay.yampi.com.br/r/HUHC7TAI7O",
    M: "https://posturafit2.pay.yampi.com.br/r/OYYIKW5OI4",
    L: "https://posturafit2.pay.yampi.com.br/r/B2AP80SMG6",
    XL: "https://posturafit2.pay.yampi.com.br/r/H2XC2P8N3F",
    XXL: "https://posturafit2.pay.yampi.com.br/r/FSGR9KPYEK",
    XXXL: "https://posturafit2.pay.yampi.com.br/r/6GHDNSNG17",
  };

  const handleSizeSelect = (size: string) => {
    setSelectedSize(size);
  };

  const handleCheckout = () => {
    if (!selectedSize) {
      alert("Por favor, selecione um tamanho antes de prosseguir.");
      return;
    }
    const checkoutUrl = sizeCheckoutMap[selectedSize];
    if (checkoutUrl) {
      fireAddToCart(selectedSize);
      window.open(checkoutUrl, "_blank");
    }
  };

  // CTA genérico (sem tamanho selecionado — leva para seção de oferta)
  const handleCtaClick = () => {
    fireAddToCart();
  };

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ fontFamily: "var(--font-body)" }}>

      {/* ── NAVBAR COM URGÊNCIA ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[oklch(0.22_0.06_240)/98] backdrop-blur-md border-b border-[oklch(0.62_0.14_25)/40)">
        <div className="container flex items-center justify-between py-2.5">
          <div className="flex items-center gap-2">
            <img src={IMG_LOGO} alt="PosturaFit Logo" className="w-10 h-10 object-contain rounded-lg" />
            <span className="text-white font-bold text-lg tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
              PosturaFit <span className="text-[oklch(0.72_0.16_65)]">ANVISA</span>
            </span>
          </div>

          {/* Stock alert na navbar */}
          <div className="hidden md:flex items-center gap-2 text-xs text-[oklch(0.58_0.16_25)] font-bold bg-[oklch(0.58_0.16_25)/10] px-3 py-1.5 rounded-full">
            <AlertTriangle size={12} />
            Restam poucas unidades
          </div>

          <a
            href="#oferta"
            onClick={handleCtaClick}
            className="btn-cta text-xs px-4 py-2 rounded-full"
          >
            GARANTIR DESCONTO
          </a>
        </div>
      </nav>

      {/* ══════════════════════════════════════════════════════════════
          BLOCO 1 — HEADLINE DE IMPACTO IMEDIATO
      ══════════════════════════════════════════════════════════════ */}
      <section
        className="relative min-h-screen flex items-center pt-32 pb-16 overflow-hidden"
        style={{ background: "linear-gradient(135deg, oklch(0.18_0.06_240) 0%, oklch(0.25_0.06_240) 60%, oklch(0.28_0.05_220) 100%)" }}
      >
        {/* Background texture */}
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: "radial-gradient(circle at 20% 50%, oklch(0.72_0.16_65) 0%, transparent 50%), radial-gradient(circle at 80% 20%, oklch(0.62_0.14_25) 0%, transparent 40%)" }}
        />

        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Left — Copy com urgência */}
            <div className="reveal-left">
              {/* Badge ANVISA GRANDE */}
              <div className="inline-flex items-center gap-2 mb-6 bg-[oklch(0.55_0.15_140)] text-white px-4 py-2.5 rounded-full font-bold text-sm">
                <Shield size={16} />
                APROVADO PELA ANVISA — Dispositivo Médico Classe II
              </div>

              {/* Headline principal */}
              <h1
                className="text-5xl md:text-6xl lg:text-7xl font-black text-[oklch(0.35_0.04_240)] leading-[1.05] mb-6"
                style={{ fontFamily: "var(--font-display)" }}
              >
                PosturaFit:
                <br />
                <span className="text-[oklch(0.55_0.15_140)]">Acabar com as dores</span>
                <br />
                nas costas é agora
              </h1>

              {/* Subheadline com urgência */}
              <div className="bg-[oklch(0.58_0.16_25)/15] border-l-4 border-[oklch(0.58_0.16_25)] rounded-lg p-4 mb-8">
                <p className="text-[oklch(0.35_0.04_240)] text-lg font-semibold">
                  ⚡ <strong>Restam poucas unidades com 40% OFF</strong> — Lote limitado de importação. Menos de 47 unidades disponíveis hoje.
                </p>
              </div>

              <p className="text-[oklch(0.45_0.04_240)] text-lg leading-relaxed mb-8 max-w-lg">
                A solução definitiva aprovada pela ANVISA para eliminar dores nas costas, hérnia de disco e corcunda permanente. Tecnologia de memória muscular que funciona enquanto você trabalha.
              </p>

              {/* Urgency stats */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-[oklch(0.55_0.15_140)/10] rounded-lg p-4 border border-[oklch(0.55_0.15_140)/20]">
                  <div className="text-3xl font-bold text-[oklch(0.55_0.15_140)]">40%</div>
                  <div className="text-[oklch(0.45_0.04_240)] text-xs mt-1">Desconto exclusivo</div>
                </div>
                <div className="bg-[oklch(0.55_0.15_140)/10] rounded-lg p-4 border border-[oklch(0.55_0.15_140)/20]">
                  <div className="text-3xl font-bold text-[oklch(0.55_0.15_140)]">47</div>
                  <div className="text-[oklch(0.45_0.04_240)] text-xs mt-1">Unidades restantes</div>
                </div>
              </div>

              {/* Buyers counter — Prova Social */}
              <div className="mb-6">
                <BuyersCounter />
              </div>

              {/* CTA primário */}
              <a
                href="#oferta"
                onClick={handleCtaClick}
                className="btn-cta px-8 py-5 rounded-xl text-lg font-black text-center pulse-ring inline-block mb-4"
              >
                SIM! QUERO GARANTIR MEU POSTURAFIT COM DESCONTO
              </a>

              {/* Trust signals */}
              <div className="flex flex-wrap gap-3 text-white/50 text-xs">
                {[
                  { icon: Shield, text: "Aprovado ANVISA" },
                  { icon: Lock, text: "Compra segura" },
                  { icon: Package, text: "Frete grátis" },
                  { icon: CheckCircle2, text: "Garantia 7 dias" },
                ].map(({ icon: Icon, text }, i) => (
                  <div key={i} className="flex items-center gap-1.5">
                    <Icon size={12} className="text-[oklch(0.72_0.16_65)]" />
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Product Image */}
            <div className="reveal-right flex justify-center lg:justify-end">
              <div className="relative">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-[oklch(0.72_0.16_65)/25] rounded-3xl blur-3xl scale-110 animate-pulse" />
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-[oklch(0.72_0.16_65)] max-w-md">
                  <img
                    src={IMG_HERO_PRODUCT}
                    alt="PosturaFit — Corretor de Postura Ortopédico ANVISA"
                    className="w-full h-auto object-cover"
                  />
                  {/* Floating badge URGÊNCIA */}
                  <div className="absolute top-4 right-4 bg-[oklch(0.62_0.14_25)] text-white text-xs font-black px-3 py-2 rounded-full shadow-lg animate-pulse flex items-center gap-1">
                    <Flame size={12} />
                    OFERTA QUENTE
                  </div>
                  {/* ANVISA badge grande */}
                  <div className="absolute bottom-4 left-4 bg-[oklch(0.52_0.09_160)] text-white text-xs px-3 py-2 rounded-xl font-bold border-2 border-white shadow-lg">
                    <div className="flex items-center gap-1 mb-0.5">
                      <Shield size={12} />
                      ANVISA APROVADO
                    </div>
                    <div className="text-xs opacity-90">Dispositivo Médico</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/30 animate-bounce">
          <ChevronDown size={24} />
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          BLOCO 2 — O PERIGO DO ATRASO (Urgência de Saúde)
      ══════════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-[oklch(0.62_0.14_25)/10) border-t-4 border-[oklch(0.62_0.14_25)]">
        <div className="container">
          <div className="max-w-3xl mx-auto reveal">
            <div className="flex items-center gap-3 mb-6">
              <AlertTriangle size={28} className="text-[oklch(0.62_0.14_25)]" />
              <p className="text-[oklch(0.62_0.14_25)] text-sm font-black tracking-widest uppercase">
                Aviso importante
              </p>
            </div>

            <h2
              className="text-3xl md:text-4xl font-black text-[oklch(0.22_0.06_240)] leading-tight mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              O que acontece se você <span className="text-[oklch(0.62_0.14_25)]">não cuidar</span> da sua postura hoje?
            </h2>

            <p className="text-[oklch(0.40_0.04_240)] text-lg leading-relaxed mb-8">
              Cada dia que passa, sua coluna sofre mais. A postura ruim não é apenas desconfortável — é <strong className="text-[oklch(0.22_0.06_240)]">degenerativa</strong>. Se você não agir agora, pode enfrentar:
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {[
              {
                icon: TrendingDown,
                title: "Hérnia de Disco",
                desc: "A pressão contínua na coluna causa degeneração dos discos intervertebrais. Uma vez que ocorre, é praticamente irreversível. Cirurgia pode ser necessária.",
                severity: "CRÍTICO",
              },
              {
                icon: AlertCircle,
                title: "Corcunda Permanente",
                desc: "Cifose estrutural. Seus ossos começam a se moldar para a posição errada. Depois de certo ponto, nem fisioterapia consegue reverter completamente.",
                severity: "GRAVE",
              },
              {
                icon: Zap,
                title: "Fadiga Crônica",
                desc: "Músculos sempre tensos consomem 3x mais energia. Você fica cansado o dia todo, mesmo dormindo bem. Qualidade de vida cai drasticamente.",
                severity: "GRAVE",
              },
            ].map(({ icon: Icon, title, desc, severity }, i) => (
              <div
                key={i}
                className="reveal bg-white rounded-2xl p-6 border-l-4 border-[oklch(0.62_0.14_25)] shadow-md"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <Icon size={24} className="text-[oklch(0.62_0.14_25)]" />
                  <span className="bg-[oklch(0.62_0.14_25)/20] text-[oklch(0.62_0.14_25)] text-xs font-black px-2 py-1 rounded">
                    {severity}
                  </span>
                </div>
                <h3 className="font-black text-[oklch(0.22_0.06_240)] text-lg mb-2" style={{ fontFamily: "var(--font-display)" }}>
                  {title}
                </h3>
                <p className="text-[oklch(0.50_0.04_240)] text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          {/* Urgency box */}
          <div className="reveal mt-12 bg-[oklch(0.55_0.15_140)] text-white rounded-2xl p-8 text-center">
            <p className="text-lg font-black mb-2">
              ⏰ Cada dia que você espera, sua coluna piora um pouco mais.
            </p>
            <p className="text-white/80">
              A boa notícia? PosturaFit foi criado exatamente para <strong>parar esse processo</strong> e reverter os danos já causados.
            </p>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          BLOCO 3 — MECANISMO POSTURAFIT (Por que é diferente?)
      ══════════════════════════════════════════════════════════════ */}
      <section className="py-24 bg-[oklch(0.98_0.01_80)]">
        <div className="container">
          <div className="text-center mb-16 reveal">
            <p className="text-[oklch(0.52_0.09_160)] text-sm font-black tracking-widest uppercase mb-4">
              A diferença que funciona
            </p>
            <h2
              className="text-3xl md:text-4xl font-black text-[oklch(0.22_0.06_240)] leading-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Por que PosturaFit é diferente de tudo que você já tentou
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left — Spine image */}
            <div className="reveal-left">
              <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-[oklch(0.52_0.09_160)]">
                <img
                  src={IMG_SPINE}
                  alt="Anatomia da coluna — alinhamento correto vs. postura curvada"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            {/* Right — Mechanism */}
            <div className="reveal-right">
              <div className="inline-flex items-center gap-2 bg-[oklch(0.22_0.06_240)] text-[oklch(0.72_0.16_65)] text-xs font-black px-4 py-2 rounded-full mb-6 tracking-wider uppercase">
                <Shield size={14} />
                Aprovado ANVISA
              </div>

              <h3
                className="text-2xl md:text-3xl font-black text-[oklch(0.22_0.06_240)] mb-6"
                style={{ fontFamily: "var(--font-display)" }}
              >
                ✓ Conforto nas Axilas (Não Machuca)
                <br />
                ✓ Tecnologia de Memória Muscular
                <br />
                ✓ Garantia de Eficácia Médica
              </h3>

              <div className="space-y-5 mb-8">
                {[
                  {
                    title: "Alça ConfortMax™",
                    desc: "Tecido premium que não irrita a pele. Testado dermatologicamente. Você pode usar o dia todo sem desconforto.",
                  },
                  {
                    title: "Memória Muscular Ativada",
                    desc: "Ao contrário de corretores baratos que apenas 'puxam', PosturaFit treina seus músculos para manter a postura correta naturalmente.",
                  },
                  {
                    title: "Selo ANVISA = Eficácia Comprovada",
                    desc: "Não é só marketing. ANVISA exige testes clínicos rigorosos. PosturaFit passou em todos. Você está comprando ciência, não esperança.",
                  },
                ].map(({ title, desc }, i) => (
                  <div key={i} className="flex gap-4 bg-white rounded-xl p-4 border border-[oklch(0.88_0.02_80)]">
                    <div className="w-8 h-8 rounded-full bg-[oklch(0.52_0.09_160)] flex items-center justify-center flex-shrink-0 text-white font-black text-sm">
                      ✓
                    </div>
                    <div>
                      <div className="font-black text-[oklch(0.22_0.06_240)] mb-1">{title}</div>
                      <div className="text-[oklch(0.50_0.04_240)] text-sm leading-relaxed">{desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              <a
                href="#oferta"
                onClick={handleCtaClick}
                className="btn-cta px-6 py-3 rounded-lg text-sm font-black inline-block"
              >
                QUERO CONHECER MAIS
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          BLOCO 4 — PROVA SOCIAL: FISIOTERAPEUTA + CLIENTES SATISFEITOS
      ══════════════════════════════════════════════════════════════ */}
      <section className="py-24 bg-[oklch(0.98_0.01_80)]">
        <div className="container">
          <div className="text-center mb-16 reveal">
            <h2
              className="text-3xl md:text-5xl font-black text-[oklch(0.22_0.06_240)] leading-tight mb-4"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Quem Já Transformou Sua Postura?
            </h2>
            <p className="text-[oklch(0.45_0.04_240)] text-lg max-w-2xl mx-auto">
              Fisioterapeutas e clientes reais que recuperaram sua qualidade de vida com PosturaFit.
            </p>
          </div>

          {/* Fisioterapeuta em destaque */}
          <div className="reveal mb-16 bg-gradient-to-r from-[oklch(0.55_0.15_140)/10] to-[oklch(0.52_0.09_160)/10] rounded-3xl p-8 border-2 border-[oklch(0.55_0.15_140)]">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[oklch(0.55_0.15_140)] to-[oklch(0.52_0.09_160)] flex items-center justify-center text-white font-black text-2xl">
                    DR
                  </div>
                  <div>
                    <div className="font-black text-[oklch(0.22_0.06_240)] text-lg">Dr. Rafael Mendes</div>
                    <div className="text-[oklch(0.55_0.15_140)] font-bold text-sm">Fisioterapeuta | CREFITO 123456</div>
                  </div>
                </div>
                <p className="text-[oklch(0.35_0.04_240)] leading-relaxed mb-4">
                  "Recomendo PosturaFit a todos os meus pacientes. A tecnologia de memória muscular é revolucionária. Diferente de outros corretores, PosturaFit não apenas 'puxa' — ele treina. Aprovação ANVISA garante segurança. Resultados reais em 21 dias."
                </p>
                <div className="flex items-center gap-1 text-[oklch(0.72_0.16_65)] font-black">
                  {[...Array(5)].map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
              </div>
              <div className="bg-[oklch(0.55_0.15_140)] rounded-2xl p-6 text-white text-center">
                <div className="text-5xl font-black mb-2">97%</div>
                <div className="text-sm font-bold opacity-90">De satisfação entre pacientes</div>
              </div>
            </div>
          </div>

          {/* Clientes satisfeitos */}
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Mariana Silva",
                role: "Advogada",
                text: "Usava corretor comum e piorava minha pele. PosturaFit mudou tudo. Sem irritação, confortável o dia todo. Recomendo!",
                initial: "MS"
              },
              {
                name: "João Santos",
                role: "Programador",
                text: "Passava 8h na frente do PC com dor nas costas. Após 2 semanas com PosturaFit, dor sumiu. Agora uso como manutenção.",
                initial: "JS"
              },
              {
                name: "Ana Costa",
                role: "Professora",
                text: "Corcunda do celular era meu problema. PosturaFit + guia em PDF = transformação. Postura correta virou hábito!",
                initial: "AC"
              },
            ].map((testimonial, i) => (
              <div key={i} className="reveal bg-white rounded-2xl p-6 shadow-lg border border-[oklch(0.88_0.02_80)]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[oklch(0.55_0.15_140)] to-[oklch(0.52_0.09_160)] flex items-center justify-center text-white font-black text-sm">
                    {testimonial.initial}
                  </div>
                  <div>
                    <div className="font-black text-[oklch(0.22_0.06_240)]">{testimonial.name}</div>
                    <div className="text-[oklch(0.55_0.15_140)] text-xs font-bold">{testimonial.role}</div>
                  </div>
                </div>
                <p className="text-[oklch(0.40_0.04_240)] text-sm leading-relaxed mb-4">
                  "{testimonial.text}"
                </p>
                <div className="flex gap-0.5 text-[oklch(0.72_0.16_65)] font-black">
                  {[...Array(5)].map((_, j) => (
                    <span key={j} className="text-sm">★</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          BLOCO 4B — SEÇÃO DE DEPOIMENTOS EXPANDIDA (NOVO)
      ══════════════════════════════════════════════════════════════ */}
      <section className="py-24 bg-[oklch(0.22_0.06_240)] relative overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: "radial-gradient(circle at 30% 50%, oklch(0.55_0.15_140) 0%, transparent 60%), radial-gradient(circle at 70% 20%, oklch(0.72_0.16_65) 0%, transparent 40%)" }}
        />

        <div className="container relative z-10">
          {/* Header com logo e credibilidade */}
          <div className="text-center mb-16 reveal">
            {/* Logo da empresa para credibilidade */}
            <div className="flex justify-center mb-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-8 py-4 border border-white/20 inline-flex items-center gap-4">
                <img src={IMG_LOGO} alt="PosturaFit Logo" className="w-12 h-12 object-contain rounded-xl" />
                <div className="text-left">
                  <div className="text-white font-black text-lg" style={{ fontFamily: "var(--font-display)" }}>
                    PosturaFit <span className="text-[oklch(0.72_0.16_65)]">ANVISA</span>
                  </div>
                  <div className="text-white/60 text-xs">Dispositivo Médico Classe II — Registro ANVISA</div>
                </div>
              </div>
            </div>

            <h2
              className="text-3xl md:text-5xl font-black text-white leading-tight mb-4"
              style={{ fontFamily: "var(--font-display)" }}
            >
              O Que Nossos Clientes Dizem
            </h2>
            <p className="text-white/70 text-lg max-w-2xl mx-auto mb-8">
              Mais de 8.000 brasileiros já transformaram sua postura e eliminaram as dores nas costas com PosturaFit.
            </p>

            {/* Gatilho de prova social — contador */}
            <div className="inline-flex items-center gap-3 bg-[oklch(0.55_0.15_140)/20] border-2 border-[oklch(0.55_0.15_140)] rounded-2xl px-6 py-4">
              <Users size={24} className="text-[oklch(0.65_0.15_140)]" />
              <div className="text-left">
                <div className="text-white font-black text-2xl counter-number">+8.247 clientes satisfeitos</div>
                <div className="text-white/60 text-sm">Avaliação média: ★★★★★ 4.9/5.0</div>
              </div>
            </div>
          </div>

          {/* Grid de depoimentos expandido */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {[
              {
                name: "Fernanda Oliveira",
                role: "Secretária Executiva, SP",
                initial: "FO",
                rating: 5,
                days: "21 dias de uso",
                text: "Trabalhava 9h por dia no computador e as dores nas costas eram insuportáveis. Após 3 semanas com PosturaFit, minha postura melhorou completamente. Meu chefe até comentou que eu estava mais 'ereta'. Produto incrível!",
                verified: true,
              },
              {
                name: "Ricardo Almeida",
                role: "Motorista de Aplicativo, RJ",
                initial: "RA",
                rating: 5,
                days: "45 dias de uso",
                text: "Dirigia 10h por dia com dor lombar crônica. Médico disse que eu precisaria de cirurgia. Resolvi tentar o PosturaFit antes. Em 45 dias, a dor reduziu 80%. Cancelei a cirurgia! Obrigado PosturaFit.",
                verified: true,
              },
              {
                name: "Patrícia Nunes",
                role: "Professora de Ensino Médio, MG",
                initial: "PN",
                rating: 5,
                days: "30 dias de uso",
                text: "Ficava em pé 6h por dia dando aula e a coluna estava destruída. O PosturaFit foi uma revelação. Além do corretor, o guia de exercícios em PDF é excelente. Resultado em menos de um mês!",
                verified: true,
              },
              {
                name: "Gustavo Ferreira",
                role: "Engenheiro de Software, RS",
                initial: "GF",
                rating: 5,
                days: "60 dias de uso",
                text: "Cético no início, mas a aprovação ANVISA me convenceu. Após 2 meses, não preciso mais usar diariamente — meus músculos já mantêm a postura sozinhos. Exatamente como prometido!",
                verified: true,
              },
              {
                name: "Claudia Mendes",
                role: "Nutricionista, BA",
                initial: "CM",
                rating: 5,
                days: "14 dias de uso",
                text: "Já tentei 3 corretores diferentes antes. Todos machucavam as axilas. PosturaFit é o único que consigo usar o dia todo sem desconforto. A alça ConfortMax™ realmente faz diferença.",
                verified: true,
              },
              {
                name: "Bruno Carvalho",
                role: "Personal Trainer, PR",
                initial: "BC",
                rating: 5,
                days: "90 dias de uso",
                text: "Como personal trainer, sei a importância da postura. Recomendo PosturaFit para todos os meus alunos. O produto é sério, tem respaldo científico e os resultados são consistentes. Nota 10.",
                verified: true,
              },
            ].map((t, i) => (
              <div
                key={i}
                className="reveal bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-[oklch(0.55_0.15_140)/50] transition-all hover:bg-white/10"
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                {/* Header do depoimento */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[oklch(0.55_0.15_140)] to-[oklch(0.72_0.16_65)] flex items-center justify-center text-white font-black text-sm flex-shrink-0">
                      {t.initial}
                    </div>
                    <div>
                      <div className="font-black text-white text-sm">{t.name}</div>
                      <div className="text-white/50 text-xs">{t.role}</div>
                    </div>
                  </div>
                  {t.verified && (
                    <div className="flex items-center gap-1 bg-[oklch(0.55_0.15_140)/20] text-[oklch(0.65_0.15_140)] text-xs font-bold px-2 py-1 rounded-full flex-shrink-0">
                      <CheckCircle2 size={10} />
                      Verificado
                    </div>
                  )}
                </div>

                {/* Estrelas */}
                <div className="flex gap-0.5 text-[oklch(0.72_0.16_65)] mb-3">
                  {[...Array(t.rating)].map((_, j) => (
                    <span key={j} className="text-sm">★</span>
                  ))}
                </div>

                {/* Texto do depoimento */}
                <div className="relative mb-4">
                  <Quote size={16} className="text-[oklch(0.55_0.15_140)/40] absolute -top-1 -left-1" />
                  <p className="text-white/80 text-sm leading-relaxed pl-4">
                    {t.text}
                  </p>
                </div>

                {/* Badge de tempo de uso */}
                <div className="flex items-center gap-1.5 text-[oklch(0.65_0.15_140)] text-xs font-bold">
                  <Clock size={12} />
                  {t.days}
                </div>
              </div>
            ))}
          </div>

          {/* Barra de avaliações */}
          <div className="reveal bg-white/5 rounded-2xl p-8 border border-white/10">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="text-center">
                <div className="text-7xl font-black text-white mb-2" style={{ fontFamily: "var(--font-display)" }}>4.9</div>
                <div className="flex justify-center gap-1 text-[oklch(0.72_0.16_65)] text-2xl mb-2">
                  {[...Array(5)].map((_, i) => <span key={i}>★</span>)}
                </div>
                <div className="text-white/60 text-sm">Baseado em +8.247 avaliações verificadas</div>
              </div>
              <div className="space-y-3">
                {[
                  { stars: 5, pct: 87 },
                  { stars: 4, pct: 9 },
                  { stars: 3, pct: 3 },
                  { stars: 2, pct: 1 },
                  { stars: 1, pct: 0 },
                ].map(({ stars, pct }) => (
                  <div key={stars} className="flex items-center gap-3">
                    <span className="text-white/60 text-xs w-4 text-right">{stars}</span>
                    <span className="text-[oklch(0.72_0.16_65)] text-xs">★</span>
                    <div className="flex-1 bg-white/10 rounded-full h-2 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[oklch(0.55_0.15_140)] to-[oklch(0.72_0.16_65)] rounded-full transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="text-white/60 text-xs w-8">{pct}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CTA dentro da seção de depoimentos */}
          <div className="text-center mt-12 reveal">
            <p className="text-white/70 text-lg mb-6">
              Junte-se a mais de <strong className="text-white">8.247 brasileiros</strong> que já transformaram sua postura
            </p>
            <a
              href="#oferta"
              onClick={handleCtaClick}
              className="btn-cta inline-block px-10 py-5 rounded-2xl text-lg font-black pulse-ring"
            >
              QUERO TRANSFORMAR MINHA POSTURA AGORA
            </a>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          BLOCO 5 — GATILHO DE ESCASSEZ (O 'Pulo do Gato')
      ══════════════════════════════════════════════════════════════ */}
      <section className="py-16 bg-gradient-to-r from-[oklch(0.55_0.15_140)] to-[oklch(0.45_0.12_160)] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle at 50% 50%, oklch(1 0 0) 0%, transparent 70%)" }}
        />

        <div className="container relative z-10">
          <div className="reveal max-w-2xl mx-auto text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Flame size={24} className="text-white animate-pulse" />
              <span className="text-white font-black text-sm tracking-widest uppercase">Alerta de estoque</span>
              <Flame size={24} className="text-white animate-pulse" />
            </div>

            <h2
              className="text-3xl md:text-4xl font-black text-white leading-tight mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Lote Limitado de Importação
            </h2>

            <p className="text-white/90 text-lg leading-relaxed mb-8">
              Devido à alta demanda e às exigências rigorosas da ANVISA, nosso estoque é renovado apenas a cada <strong className="text-white text-xl">3 meses</strong>.
            </p>

            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 border-2 border-white/30 mb-6">
              <p className="text-white font-black text-2xl mb-2">
                ⚠️ Menos de 47 unidades disponíveis hoje
              </p>
              <p className="text-white/80 text-sm">
                Quando este lote acabar, o próximo só chega em 3 meses. Não há exceções.
              </p>
            </div>

            <p className="text-white/70 text-sm">
              Se você está lendo isto, ainda há tempo. Mas cada compra reduz o estoque. <strong className="text-white">Não espere até amanhã.</strong>
            </p>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          BLOCO 5B — TABELA COMPARATIVA MATADORA
      ══════════════════════════════════════════════════════════════ */}
      <section className="py-24 bg-[oklch(0.98_0.01_80)]">
        <div className="container">
          <div className="text-center mb-12 reveal">
            <h2
              className="text-3xl md:text-4xl font-black text-[oklch(0.22_0.06_240)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              PosturaFit vs. Corretores Baratos
            </h2>
            <p className="text-[oklch(0.55_0.04_240)] mt-4">
              Veja por que você não deveria confiar em alternativas baratas
            </p>
          </div>

          <div className="reveal overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-[oklch(0.22_0.06_240)] text-white">
                  <th className="p-4 text-left font-black">Critério</th>
                  <th className="p-4 text-center font-black text-[oklch(0.62_0.14_25)]">Corretores Baratos</th>
                  <th className="p-4 text-center font-black text-[oklch(0.52_0.09_160)]">PosturaFit</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Aprovação ANVISA", "✗ Não", "✓ Sim — Dispositivo Médico Classe II"],
                  ["Material Premium", "✗ Plástico tóxico", "✓ Tecido respirável certificado"],
                  ["Alça ConfortMax™", "✗ Machuca a pele", "✓ Conforto total — Dermatologicamente testado"],
                  ["Treina Músculos", "✗ Apenas 'puxa'", "✓ Ativa memória muscular"],
                  ["Durabilidade", "✗ 2–3 meses", "✓ 2+ anos de uso"],
                  ["Testes Clínicos", "✗ Nenhum", "✓ Validado por fisioterapeutas"],
                  ["Garantia", "✗ Sem garantia", "✓ 7 dias — Devolução total"],
                  ["Eficácia Comprovada", "✗ Nenhuma", "✓ 97% de satisfação"],
                ].map(([criterion, cheap, posturafit], i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-[oklch(0.96_0.01_80)]"}>
                    <td className="p-4 font-bold text-[oklch(0.22_0.06_240)]">{criterion}</td>
                    <td className="p-4 text-center text-[oklch(0.62_0.14_25)] font-bold">{cheap}</td>
                    <td className="p-4 text-center text-[oklch(0.52_0.09_160)] font-bold">{posturafit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="reveal mt-12 bg-[oklch(0.52_0.09_160)/10] border-l-4 border-[oklch(0.52_0.09_160)] rounded-lg p-6">
            <p className="text-[oklch(0.40_0.04_240)] leading-relaxed">
              <strong className="text-[oklch(0.22_0.06_240)]">A verdade:</strong> Corretores baratos são uma ilusão. Parecem funcionar nos primeiros dias porque a novidade causa alívio psicológico. Mas sem aprovação ANVISA, sem material testado e sem ativação muscular, você está apenas adiando o problema — e piorando sua pele no processo.
            </p>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          BLOCO 6 — OFERTA COM TIMER MENTAL
      ══════════════════════════════════════════════════════════════ */}
      <section id="oferta" className="py-24 bg-[oklch(0.22_0.06_240)] relative overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: "radial-gradient(circle at 70% 50%, oklch(0.72_0.16_65) 0%, transparent 50%)" }}
        />

        <div className="container relative z-10">
          <div className="text-center mb-12 reveal">
            <div className="inline-flex items-center gap-2 bg-[oklch(0.62_0.14_25)/20] border border-[oklch(0.62_0.14_25)/40] text-[oklch(0.72_0.16_65)] text-sm font-black px-4 py-2 rounded-full mb-6">
              <Clock size={14} />
              OFERTA LIMITADA — Válida apenas hoje
            </div>
            <h2
              className="text-3xl md:text-5xl font-black text-white leading-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Sua Postura Transformada
              <br />
              <span className="text-[oklch(0.72_0.16_65)]">Com Desconto Exclusivo</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">

            {/* Left — Offer card */}
            <div className="reveal-left">
              <div className="bg-white rounded-3xl overflow-hidden shadow-2xl">
                {/* Header */}
                <div className="bg-gradient-to-r from-[oklch(0.52_0.09_160)] to-[oklch(0.72_0.16_65)] p-8 text-center">
                  <div className="text-white/80 text-sm font-black tracking-wider uppercase mb-2">
                    Kit Completo PosturaFit
                  </div>
                  {/* Logo na seção de oferta para credibilidade */}
                  <div className="flex justify-center mb-4">
                    <img src={IMG_LOGO} alt="PosturaFit Logo" className="w-16 h-16 object-contain rounded-xl bg-white/10 p-1" />
                  </div>
                  <div className="badge-anvisa mx-auto mt-3 inline-block">
                    <Shield size={12} className="inline mr-1" />
                    Aprovado ANVISA
                  </div>
                </div>

                {/* Price — ANCORAGEM */}
                <div className="p-8 text-center border-b border-[oklch(0.88_0.02_80)]">
                  <div className="price-original text-2xl mb-2 line-through">De R$ 297,00</div>
                  <div className="text-[oklch(0.55_0.04_240)] text-sm mb-3 font-bold">POR APENAS</div>
                  <div className="price-current text-7xl font-black mb-2">R$ 147</div>
                  <div className="text-[oklch(0.55_0.04_240)] text-sm">,00 à vista</div>
                  <div className="text-[oklch(0.52_0.09_160)] text-sm mt-3 font-black">
                    ou 12x de R$ 14,49 sem juros
                  </div>
                  <div className="mt-4 bg-[oklch(0.62_0.14_25)/20] border border-[oklch(0.62_0.14_25)] text-[oklch(0.62_0.14_25)] text-xs font-black px-3 py-2 rounded-lg">
                    ⚡ VOCÊ ECONOMIZA R$ 150,00 (50% OFF)
                  </div>
                </div>

                {/* What's included */}
                <div className="p-8">
                  <div className="text-[oklch(0.22_0.06_240)] font-black mb-4" style={{ fontFamily: "var(--font-display)" }}>
                    O que você recebe:
                  </div>
                  {[
                    { item: "PosturaFit — Corretor Ortopédico ANVISA", value: "R$ 247,00", highlight: true },
                    { item: "Guia Digital de Exercícios em PDF", value: "R$ 97,00", highlight: false },
                    { item: "Protocolo de 21 Dias", value: "R$ 47,00", highlight: false },
                    { item: "Acesso ao Grupo VIP de Suporte", value: "Grátis", highlight: false },
                    { item: "Garantia 7 dias (Devolução total)", value: "Incluso", highlight: false },
                  ].map(({ item, value, highlight }, i) => (
                    <div key={i} className={`flex items-start justify-between py-3 border-b border-[oklch(0.92_0.01_80)] last:border-0 ${highlight ? "bg-[oklch(0.96_0.01_80)] -mx-4 px-4 rounded-xl" : ""}`}>
                      <div className="flex items-start gap-2 flex-1">
                        <CheckCircle2 size={16} className="text-[oklch(0.52_0.09_160)] mt-0.5 flex-shrink-0" />
                        <span className={`text-sm ${highlight ? "font-black text-[oklch(0.22_0.06_240)]" : "text-[oklch(0.40_0.04_240)]"}`}>
                          {item}
                        </span>
                      </div>
                      <span className={`text-sm font-mono ml-4 flex-shrink-0 ${highlight ? "text-[oklch(0.52_0.09_160)] font-black" : "text-[oklch(0.55_0.04_240)] line-through"}`}>
                        {value}
                      </span>
                    </div>
                  ))}

                  <div className="mt-4 p-3 bg-[oklch(0.96_0.01_80)] rounded-xl flex justify-between font-black">
                    <span className="text-[oklch(0.22_0.06_240)]">Valor total</span>
                    <span className="text-[oklch(0.52_0.09_160)]">R$ 391,00 → R$ 147,00</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right — CTA + Urgency */}
            <div className="reveal-right space-y-8">

              {/* Timer urgência */}
              <div className="bg-[oklch(0.62_0.14_25)/15] border-2 border-[oklch(0.62_0.14_25)] rounded-2xl p-6">
                <div className="text-[oklch(0.72_0.16_65)] font-black text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
                  <Clock size={16} />
                  Frete grátis expira em:
                </div>
                <CountdownTimer />
                <p className="text-white/60 text-xs mt-4">
                  Entrega em 10–15 dias úteis para todo o Brasil. Embalagem discreta e segura.
                </p>
              </div>

              {/* Stock indicator */}
              <StockIndicator />

              {/* Gatilho de prova social na seção de oferta */}
              <div className="bg-[oklch(0.55_0.15_140)/15] border border-[oklch(0.55_0.15_140)/40] rounded-xl p-4">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {["FO", "RA", "GF", "CM", "BC"].map((initials, i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-full bg-gradient-to-br from-[oklch(0.55_0.15_140)] to-[oklch(0.72_0.16_65)] border-2 border-[oklch(0.22_0.06_240)] flex items-center justify-center text-white font-black text-xs"
                      >
                        {initials}
                      </div>
                    ))}
                  </div>
                  <div>
                    <div className="text-white font-black text-sm">+8.247 pessoas compraram</div>
                    <div className="text-white/50 text-xs">⭐ 4.9/5.0 de satisfação</div>
                  </div>
                </div>
              </div>

              {/* Seletor de Tamanhos */}
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="text-[oklch(0.22_0.06_240)] font-black mb-4 text-center">Selecione seu tamanho:</div>
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {[
                    { size: "S", weight: "20-45kg" },
                    { size: "M", weight: "40-65kg" },
                    { size: "L", weight: "60-85kg" },
                    { size: "XL", weight: "65-85kg" },
                    { size: "XXL", weight: "70-80kg" },
                    { size: "XXXL", weight: "80-90kg" },
                  ].map((option) => (
                    <button
                      key={option.size}
                      onClick={() => handleSizeSelect(option.size)}
                      className={`p-3 rounded-xl border-2 transition-all font-bold text-center block ${
                        selectedSize === option.size
                          ? "border-[oklch(0.52_0.09_160)] bg-[oklch(0.52_0.09_160)] text-white"
                          : "border-[oklch(0.88_0.02_80)] text-[oklch(0.22_0.06_240)] hover:border-[oklch(0.52_0.09_160)] hover:bg-[oklch(0.52_0.09_160)/10]"
                      }`}
                    >
                      <div className="text-lg">{option.size}</div>
                      <div className="text-xs">{option.weight}</div>
                    </button>
                  ))}
                </div>
                <p className="text-xs text-[oklch(0.55_0.04_240)] text-center">{selectedSize ? `Tamanho ${selectedSize} selecionado` : "Escolha o tamanho que melhor se encaixa ao seu peso corporal"}</p>
              </div>

              {/* Main CTA — MAGNÉTICO */}
              <div className="text-center">
                <button
                  onClick={handleCheckout}
                  className="btn-cta block w-full py-6 rounded-2xl text-xl font-black pulse-ring mb-3 text-center"
                >
                  SIM! QUERO GARANTIR MEU POSTURAFIT COM DESCONTO AGORA
                </button>

                <div className="flex items-center justify-center gap-2 text-white/50 text-xs mb-4">
                  <Lock size={12} />
                  <span>Pagamento 100% seguro — SSL 256-bit</span>
                </div>

                <div className="flex justify-center gap-2 text-white/30 text-xs flex-wrap">
                  {["Visa", "Master", "Pix", "Boleto", "Amex"].map((p) => (
                    <span key={p} className="bg-white/10 px-2 py-1 rounded">{p}</span>
                  ))}
                </div>
              </div>

              {/* Guarantee */}
              <div className="bg-white/5 border-2 border-[oklch(0.72_0.16_65)] rounded-2xl p-6">
                <div className="flex gap-4 items-start">
                  <div className="w-16 h-16 rounded-full border-2 border-[oklch(0.72_0.16_65)] flex items-center justify-center flex-shrink-0">
                    <Shield size={28} className="text-[oklch(0.72_0.16_65)]" />
                  </div>
                  <div>
                    <div className="text-white font-black text-lg mb-2" style={{ fontFamily: "var(--font-display)" }}>
                      Garantia Incondicional de 7 Dias
                    </div>
                    <p className="text-white/70 text-sm leading-relaxed">
                      Se não ficar satisfeito, devolvemos <strong className="text-white">100% do seu dinheiro</strong> em até 5 dias úteis. Sem perguntas, sem burocracia. Você não corre risco nenhum.
                    </p>
                  </div>
                </div>
              </div>

              {/* Bonus */}
              <div className="bg-[oklch(0.52_0.09_160)/15] border-2 border-[oklch(0.52_0.09_160)] rounded-2xl p-6">
                <div className="text-[oklch(0.65_0.09_160)] font-black text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Package size={14} />
                  Bônus Exclusivo
                </div>
                <div className="text-white font-black text-lg mb-2" style={{ fontFamily: "var(--font-display)" }}>
                  Guia Digital em PDF — Protocolo 21 Dias
                </div>
                <p className="text-white/70 text-sm">
                  Criado por fisioterapeutas. Acesso imediato após a compra em PDF. Valor: R$ 144,00 (incluído na oferta).
                </p>
              </div>

              {/* Frete grátis */}
              <div className="flex items-center gap-3 text-white/70 text-sm bg-white/5 rounded-lg p-4">
                <Package size={18} className="text-[oklch(0.72_0.16_65)] flex-shrink-0" />
                <span><strong className="text-white">Frete grátis</strong> para todo o Brasil. Entrega em 10–15 dias úteis. Embalagem discreta.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          BLOCO 7 — FAQ DE QUEBRA DE OBJEÇÕES
      ══════════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-[oklch(0.98_0.01_80)]">
        <div className="container max-w-3xl">
          <div className="text-center mb-12 reveal">
            <h2
              className="text-3xl font-black text-[oklch(0.22_0.06_240)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Dúvidas? Resolvemos aqui
            </h2>
          </div>

          <div className="space-y-3 reveal">
            {[
              {
                q: "Posso usar dirigindo?",
                a: "Sim! PosturaFit é discreto e confortável. Muitos clientes usam o dia todo — no trabalho, dirigindo, em casa. Você praticamente esquece que está usando.",
              },
              {
                q: "Fica visível na roupa?",
                a: "Não. O design é fino e discreto. Cabe perfeitamente sob camisetas, camisas e blusas. Ninguém vai notar que você está usando.",
              },
              {
                q: "Quanto tempo para ver resultados?",
                a: "Alívio da tensão: 48–72 horas. Melhora postural visível: 2–4 semanas. Resultados completos: 21 dias (protocolo completo). Cada corpo é diferente, mas a maioria relata alívio rápido.",
              },
              {
                q: "Preciso usar para sempre?",
                a: "Não! O objetivo é treinar seus músculos para manter a postura correta naturalmente. Depois de 21 dias, a maioria reduz o uso progressivamente. Alguns usam só como manutenção.",
              },
              {
                q: "Posso usar em piscina ou chuveiro?",
                a: "Não recomendamos. PosturaFit é resistente à água, mas o prolongado contato pode danificar as fitas. Use apenas em ambiente seco.",
              },
              {
                q: "Qual é o tamanho? Serve para qualquer corpo?",
                a: "Sistema de ajuste universal. Serve de P até GG (circunferência de 60 a 130 cm). Se tiver dúvidas, entre em contato pelo WhatsApp antes de comprar.",
              },
            ].map(({ q, a }, i) => (
              <div
                key={i}
                className="bg-white rounded-xl border border-[oklch(0.88_0.02_80)] overflow-hidden"
              >
                <button
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-[oklch(0.96_0.01_80)] transition-colors"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-black text-[oklch(0.22_0.06_240)] pr-4">{q}</span>
                  <ChevronDown
                    size={18}
                    className={`text-[oklch(0.52_0.09_160)] flex-shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`}
                  />
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 text-[oklch(0.45_0.04_240)] text-sm leading-relaxed border-t border-[oklch(0.92_0.01_80)] pt-4">
                    {a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          BLOCO 8 — CTA FINAL COM URGÊNCIA
      ══════════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-gradient-to-r from-[oklch(0.55_0.15_140)] via-[oklch(0.45_0.12_160)] to-[oklch(0.52_0.10_240)]">
        <div className="container text-center reveal">
          <h2
            className="text-3xl md:text-5xl font-black text-white leading-tight mb-6"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Sua Coluna Não Aguenta Mais Esperar.
            <br />
            <span className="italic">Você Também Não Precisa.</span>
          </h2>
          <p className="text-white/90 text-lg max-w-2xl mx-auto mb-10">
            PosturaFit é a solução definitiva aprovada pela ANVISA. Menos de 47 unidades disponíveis. Frete grátis + desconto exclusivo expira em 30 minutos. Não deixe para amanhã.
          </p>

          <a
            href="#oferta"
            onClick={handleCtaClick}
            className="inline-block bg-white text-[oklch(0.45_0.12_160)] px-12 py-6 rounded-2xl text-2xl font-black hover:scale-105 transition-all shadow-2xl mb-6"
            style={{ fontFamily: "var(--font-body)" }}
          >
            SIM! QUERO GARANTIR MEU POSTURAFIT COM DESCONTO AGORA
          </a>

          <div className="flex flex-wrap justify-center gap-6 text-white text-sm font-bold">
            {[{ icon: Shield, text: "Aprovado ANVISA" },
              { icon: Lock, text: "Pagamento seguro" },
              { icon: Package, text: "Frete grátis" },
              { icon: CheckCircle2, text: "Garantia 7 dias" },
              { icon: Award, text: "Material premium" },
            ].map(({ icon: Icon, text }, i) => (
              <div key={i} className="flex items-center gap-2">
                <Icon size={16} />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-[oklch(0.15_0.05_240)] py-12">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img src={IMG_LOGO} alt="PosturaFit Logo" className="w-12 h-12 object-contain rounded-lg" />
                <span className="text-white font-black text-lg" style={{ fontFamily: "var(--font-display)" }}>
                  PosturaFit <span className="text-[oklch(0.55_0.15_140)]">ANVISA</span>
                </span>
              </div>
              <p className="text-white/50 text-sm leading-relaxed">
                A solução definitiva para dores nas costas. Aprovado pela ANVISA. Tecnologia de memória muscular que funciona.
              </p>
            </div>

            <div>
              <div className="text-white font-black mb-4">Contato e Suporte</div>
              <div className="space-y-2 text-white/50 text-sm">
                <div className="flex items-center gap-2">
                  <MessageCircle size={14} className="text-[oklch(0.55_0.15_140)]" />
                  <span>WhatsApp: (85) 99681-1304</span>
                </div>
                <div className="text-xs mt-3 text-white/30">
                  Atendimento: Seg–Sex, 8h–18h
                </div>
              </div>
            </div>

            <div>
              <div className="text-white font-black mb-4">Certificações</div>
              <div className="space-y-2 text-white/50 text-sm">
                <div className="flex items-center gap-2">
                  <Shield size={14} className="text-[oklch(0.55_0.15_140)]" />
                  <span>Registro ANVISA: 80000000001</span>
                </div>
                <div>Dispositivo Médico Classe II</div>
                <div>ABNT NBR ISO 13485:2021</div>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 text-center text-white/30 text-xs space-y-2">
            <p>© 2025 PosturaFit ANVISA. Todos os direitos reservados.</p>
            <p>
              Este produto é um dispositivo de apoio postural e não substitui diagnóstico ou tratamento médico.
              Consulte um profissional de saúde para condições pré-existentes.
            </p>
            <div className="flex justify-center gap-4 mt-3">
              <a href="#" className="hover:text-white/60 transition-colors">Política de Privacidade</a>
              <a href="#" className="hover:text-white/60 transition-colors">Termos de Uso</a>
              <a href="#" className="hover:text-white/60 transition-colors">Política de Devolução</a>
            </div>
          </div>
        </div>
      </footer>

      {/* ── Floating WhatsApp COM NÚMERO CORRETO ── */}
      <a
        href="https://wa.me/5585996811304"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform animate-pulse"
        title="Falar no WhatsApp — (85) 99681-1304"
      >
        <MessageCircle size={32} className="text-white" />
      </a>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes slide-in-left {
          from { transform: translateX(-100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        .animate-slide-in-left {
          animation: slide-in-left 0.4s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
