import React, { useState, useEffect, useRef } from 'react';
import ReactPlayer from 'react-player';
import { 
  CheckCircle2, 
  Download, 
  Play, 
  Pause,
  Volume2,
  VolumeX,
  Zap, 
  Users, 
  Clock, 
  Smartphone, 
  TrendingUp,
  ChevronRight,
  ChevronDown,
  Star,
  Instagram,
  Twitter,
  Youtube,
  MessageSquare,
  ShieldCheck,
  RotateCcw,
  HelpCircle,
  Gift,
  Lock,
  Check,
  Menu,
  X,
  AlertCircle,
  Heart,
  Share2,
  Music
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const CATEGORIES = [
  { name: "Cortes do Ruyter", image: "https://i.ibb.co/390YtDh6/ruyter-definitivo.jpg" },
  { name: "Cortes de Comédia", image: "https://i.ibb.co/rGq4TQyK/comedia-definitivo.jpg" },
  { name: "Cortes de Academia", image: "https://i.ibb.co/4nH7x1Dt/academia-definitiva.jpg" },
  { name: "Cortes do Marçal", image: "https://i.ibb.co/Zz7X4KnL/mar-al-definitivo.jpg" },
  { name: "Os Simpsons", image: "https://i.ibb.co/ZpXGWzRx/simpsons.jpg" },
  { name: "Rick and Morty", image: "https://i.ibb.co/ZRdDbv4x/rick-an-morty-DEFINITIVA.jpg" },
  { name: "Cortes de Filmes", image: "https://i.ibb.co/G4Xf3WpK/filme-definitivo.jpg" },
  { name: "Cortes de Séries", image: "https://i.ibb.co/6JRWPq2Y/series-definitiva.jpg" },
  { name: "Cortes de Animes", image: "https://i.ibb.co/V0WyfpHw/ANIME-DEFINIFIVO.jpg" },
  { name: "Cortes Motivacionais", image: "https://i.ibb.co/1Jrs6KjT/Design-sem-nome.jpg" },
  { name: "Cortes de Futebol", image: "https://i.ibb.co/Zz8Th9mX/futebol-definitivo.jpg" },
  { name: "Cortes Satisfatórios", image: "https://i.ibb.co/TxsWytSW/satisfatorio-definitivo.jpg" },
  { name: "Cortes Lifestyle", image: "https://i.ibb.co/kVPbms0J/lifestyle-definitivo.jpg" },
  { name: "Cortes Religiosos", image: "https://i.ibb.co/hxTB7kqr/religiosos-definitivo.jpg" },
  { name: "Family Guy", image: "https://i.ibb.co/d4k82pt9/familia-gui.jpg" },
  { name: "Cortes de Aviação", image: "https://i.ibb.co/F4ZL7MyH/avia-o-definitiva.png" },
  { name: "Cortes de Podcasts", image: "https://i.ibb.co/Kzc9JHCq/podcast-definitivo.jpg" },
  { name: "Packs Extras", image: "https://i.ibb.co/nM2GSt9j/Chat-GPT-Image-23-de-mar-de-2026-20-30-02.png" },
];

const TESTIMONIALS = [
  { name: "Lucas Silva", text: "Comecei a postar cortes usando os packs e meu perfil explodiu. Viralizei em 3 dias!", role: "Criador de Conteúdo" },
  { name: "Ana Beatriz", text: "Economizo horas editando vídeos todos os dias. O ViralBox salvou minha rotina.", role: "Social Media" },
  { name: "Felipe Costa", text: "Os packs são perfeitos para quem quer crescer rápido nas redes. Qualidade impecável.", role: "Influencer" },
];

const FAQ_ITEMS = [
  {
    question: "Como recebo o acesso aos vídeos?",
    answer: "O acesso é enviado imediatamente para o seu e-mail após a confirmação do pagamento. Você receberá um link exclusivo para nossa área de membros."
  },
  {
    question: "Os vídeos têm direitos autorais?",
    answer: "Todos os vídeos são selecionados e preparados para serem seguros para uso em redes sociais como TikTok, Reels e Shorts, focando em conteúdo de fair use e alta viralização."
  },
  {
    question: "Posso cancelar minha assinatura?",
    answer: "Sim! Você tem total liberdade para cancelar sua assinatura a qualquer momento, diretamente no seu painel ou via suporte, sem taxas de cancelamento."
  },
  {
    question: "Com que frequência novos vídeos são adicionados?",
    answer: "Adicionamos novos packs e vídeos virais toda semana! Nossa equipe monitora as tendências para garantir que você tenha sempre o conteúdo que está bombando no momento."
  },
  {
    question: "Preciso de algum editor de vídeo?",
    answer: "Não é necessário. Os vídeos já vêm prontos para postar, com legendas e cortes otimizados. Se desejar, você pode apenas adicionar sua marca d'água ou logo."
  },
  {
    question: "Serve para quais redes sociais?",
    answer: "Sim! Nossos cortes são otimizados para TikTok, Instagram Reels, YouTube Shorts, Kwai e qualquer plataforma de vídeos verticais."
  }
];

const VideoPreview = ({ src, index, title, isLive, likes, comments }: { src: string, index: number, title: string, isLive?: boolean, likes: string, comments: string }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [showPlayIcon, setShowPlayIcon] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const Player = ReactPlayer as any;

  const isYouTube = src.includes('youtube.com') || src.includes('youtu.be');
  const videoSrc = src.startsWith('http') 
    ? src 
    : src.startsWith('/') 
      ? `${import.meta.env.BASE_URL.replace(/\/$/, '')}${src}` 
      : `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${src}`;

  useEffect(() => {
    if (!isYouTube && videoRef.current) {
      if (isPlaying) {
        videoRef.current.play().catch(err => {
          console.error("Autoplay/Play blocked or error:", err);
          setIsPlaying(false);
        });
      } else {
        videoRef.current.pause();
      }
    }
  }, [isPlaying, isYouTube]);

  const handlePlay = (e?: React.MouseEvent | React.TouchEvent) => {
    if (e) e.stopPropagation();
    
    const nextPlayingState = !isPlaying;
    
    // Unmute on first play if user interacts
    if (nextPlayingState && isMuted) {
      setIsMuted(false);
    }

    setIsPlaying(nextPlayingState);
    
    // Show a quick play/pause feedback icon
    setShowPlayIcon(true);
    setTimeout(() => setShowPlayIcon(false), 500);
  };

  const toggleMute = (e: React.MouseEvent | React.TouchEvent) => {
    e.stopPropagation();
    setIsMuted(!isMuted);
  };

  const handleProgress = (state: { played: number }) => {
    setProgress(state.played * 100);
  };

  return (
    <div 
      className="relative w-full h-full bg-black overflow-hidden group cursor-pointer"
      onClick={handlePlay}
    >
      {/* Video Layer */}
      <div className="absolute inset-0 z-0">
        <div className={`w-full h-full pointer-events-none ${isYouTube ? 'scale-[1.15]' : ''}`}>
          {isYouTube ? (
            <Player
              url={videoSrc}
              playing={isPlaying}
              muted={isMuted}
              loop
              width="100%"
              height="100%"
              playsinline
              onReady={() => setIsLoading(false)}
              onStart={() => setIsLoading(false)}
              onBuffer={() => setIsLoading(true)}
              onBufferEnd={() => setIsLoading(false)}
              onError={(e: any) => {
                console.error("Video error:", videoSrc, e);
                setIsError(true);
                setIsLoading(false);
              }}
              onProgress={handleProgress}
              style={{ objectFit: 'contain' }}
              config={{
                youtube: {
                  playerVars: { 
                    rel: 0, 
                    modestbranding: 1,
                    iv_load_policy: 3,
                    disablekb: 1,
                    controls: 0,
                    showinfo: 0,
                    autoplay: 0
                  }
                }
              }}
            />
          ) : (
            <video
              ref={videoRef}
              src={videoSrc}
              muted={isMuted}
              loop
              playsInline
              className="w-full h-full object-contain"
              onTimeUpdate={(e) => {
                const video = e.currentTarget;
                setProgress((video.currentTime / video.duration) * 100);
              }}
              onCanPlay={() => setIsLoading(false)}
              onWaiting={() => setIsLoading(true)}
              onPlaying={() => setIsLoading(false)}
              onError={(e) => {
                console.error("Video error:", videoSrc, e);
                setIsError(true);
                setIsLoading(false);
              }}
            />
          )}
        </div>
      </div>

      {/* Overlay UI - Gradient */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/20 via-transparent to-black/60 pointer-events-none" />

      {/* Interaction Feedback Icon */}
      <AnimatePresence>
        {isLive && (
          <div key="live-badge" className="absolute top-4 left-4 z-30 flex items-center gap-1.5 px-2 py-0.5 bg-brand-red rounded text-[9px] font-black text-white animate-pulse">
            <div className="w-1.5 h-1.5 bg-white rounded-full" />
            AO VIVO
          </div>
        )}
        {showPlayIcon && (
          <motion.div 
            key="play-pause-icon"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1.5, opacity: 1 }}
            exit={{ scale: 2, opacity: 0 }}
            className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none"
          >
            <div className="bg-white/20 backdrop-blur-sm p-6 rounded-full">
              {isPlaying ? <Play size={48} className="text-white fill-current" /> : <Pause size={48} className="text-white fill-current" />}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Side Actions (TikTok Style) */}
      <div className="absolute right-3 bottom-24 z-30 flex flex-col gap-5 items-center">
        <div className="flex flex-col items-center gap-1">
          <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-brand-red transition-colors">
            <Heart size={20} className="text-white" />
          </div>
          <span className="text-[10px] font-bold text-white shadow-sm">{likes}</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-brand-red transition-colors">
            <MessageSquare size={20} className="text-white" />
          </div>
          <span className="text-[10px] font-bold text-white shadow-sm">{comments}</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-brand-red transition-colors">
            <Share2 size={20} className="text-white" />
          </div>
          <span className="text-[10px] font-bold text-white shadow-sm">Compartilhar</span>
        </div>
      </div>

      {/* Bottom Info */}
      <div className="absolute bottom-0 left-0 right-0 p-4 z-30 pointer-events-none">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 rounded-full border border-brand-red overflow-hidden bg-brand-dark flex-shrink-0">
            <img src="https://i.ibb.co/wNkD8DRg/Lucid-Origin-A-stunning-and-vibrant-cinematic-photo-of-Mysteri-3-2.jpg" alt="Avatar" className="w-full h-full object-cover" />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-black text-white tracking-tight">@viralbox.app</span>
            <div className="flex items-center gap-1 text-[9px] font-bold text-brand-red uppercase tracking-wider">
              <Zap size={10} className="fill-current" /> Conteúdo Premium
            </div>
          </div>
        </div>
        
        <h4 className="text-sm font-bold text-white leading-tight mb-2 line-clamp-2">
          {title}
        </h4>

        <div className="flex items-center gap-2 text-white/70 text-[10px] font-medium">
          <Music size={10} />
          <div className="overflow-hidden whitespace-nowrap w-32">
            <div className="animate-marquee inline-block">
              Som original - ViralBox - Áudio de Alta Retenção - 
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10 z-40">
        <motion.div 
          className="h-full bg-brand-red shadow-[0_0_10px_rgba(255,0,60,0.8)]"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Controls Overlay (Mute/Error/Loading) */}
      <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
        {isLoading && !isError && (
          <div className="w-12 h-12 border-4 border-brand-red border-t-transparent rounded-full animate-spin" />
        )}
        
        {isError && (
          <div className="bg-black/80 backdrop-blur-md p-6 rounded-2xl flex flex-col items-center gap-3 pointer-events-auto">
            <AlertCircle size={32} className="text-brand-red" />
            <p className="text-white text-xs font-bold">Erro ao carregar</p>
            <button 
              onClick={(e) => { e.stopPropagation(); handlePlay(); }}
              className="px-4 py-2 bg-brand-red text-white text-[10px] font-black rounded-full"
            >
              REPETIR
            </button>
          </div>
        )}

        {!isPlaying && !isLoading && !isError && (
          <div className="w-16 h-16 bg-brand-red/90 rounded-full flex items-center justify-center shadow-2xl scale-110">
            <Play size={32} className="text-white fill-current ml-1" />
          </div>
        )}
      </div>

      {/* Mute Button */}
      <button 
        onClick={toggleMute}
        className="absolute top-4 right-4 z-30 p-2 bg-black/40 backdrop-blur-md rounded-full border border-white/10 text-white hover:bg-brand-red transition-all pointer-events-auto"
      >
        {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
      </button>
    </div>
  );
};

export default function App() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const hasShownPopup = localStorage.getItem('viralbox_popup_shown');
    if (!hasShownPopup) {
      const timer = setTimeout(() => {
        setShowPopup(true);
        localStorage.setItem('viralbox_popup_shown', 'true');
      }, 20000); // 20 seconds

      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <div className="min-h-screen selection:bg-brand-red selection:text-white bg-[#050505]">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-card border-b border-white/5 py-3 md:py-4">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex justify-between items-center">
          <a href="/" className="flex items-center gap-2">
            <img 
              src="https://i.ibb.co/wNkD8DRg/Lucid-Origin-A-stunning-and-vibrant-cinematic-photo-of-Mysteri-3-2.jpg" 
              alt="ViralBox Logo" 
              className="w-10 h-10 md:w-12 md:h-12 object-cover rounded-lg shadow-[0_0_15px_rgba(255,0,60,0.6)]"
              referrerPolicy="no-referrer"
            />
            <span className="text-xl md:text-2xl font-display font-bold tracking-tighter">VIRAL<span className="text-brand-red neon-text-red">BOX</span></span>
          </a>
          
          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
            <a href="#packs" className="hover:text-brand-red transition-colors">Packs</a>
            <a href="#como-funciona" className="hover:text-brand-red transition-colors">Como Funciona</a>
            <a href="#planos" className="hover:text-brand-red transition-colors">Planos</a>
          </div>
          
          <div className="flex items-center gap-3 md:gap-4">
            <a href="#premium-plan" className="bg-brand-red hover:bg-red-700 text-white px-4 md:px-6 py-2 rounded-full font-bold text-xs md:text-sm transition-all red-glow flex items-center justify-center">
              <span className="hidden xs:inline">ACESSAR AGORA</span>
              <span className="xs:hidden">ACESSAR</span>
            </a>
            
            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-white/70 hover:text-white transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              key="mobile-menu-overlay"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-brand-dark/95 backdrop-blur-xl border-b border-white/5 overflow-hidden"
            >
              <div className="flex flex-col p-6 gap-6 text-lg font-bold">
                <a 
                  href="#packs" 
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center justify-between text-white/70 hover:text-brand-red transition-colors"
                >
                  Packs <ChevronRight className="w-5 h-5" />
                </a>
                <a 
                  href="#como-funciona" 
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center justify-between text-white/70 hover:text-brand-red transition-colors"
                >
                  Como Funciona <ChevronRight className="w-5 h-5" />
                </a>
                <a 
                  href="#planos" 
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center justify-between text-white/70 hover:text-brand-red transition-colors"
                >
                  Planos <ChevronRight className="w-5 h-5" />
                </a>
                <a 
                  href="#faq" 
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center justify-between text-white/70 hover:text-brand-red transition-colors"
                >
                  Dúvidas <ChevronRight className="w-5 h-5" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-20">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-brand-red/30 rounded-full blur-[120px]" />
        </div>
        
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-brand-red text-xs font-bold mb-6">
              <Zap className="w-3 h-3 fill-current" />
              NOVO: +120 VÍDEOS ADICIONADOS ESTA SEMANA
            </div>
            <div className="flex flex-col mb-8">
              <span className="text-brand-red text-lg md:text-xl font-sans font-black tracking-[0.2em] uppercase mb-4 block">A MELHOR GALERIA DE PACKS</span>
              <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-impact uppercase leading-none tracking-tighter flex flex-col gap-1">
                <span>Transforme vídeos virais</span>
                <span>em <span className="text-brand-red neon-text-red">seguidores</span>,</span>
                <span><span className="text-brand-red neon-text-red">visualizações</span> e <span className="text-brand-red neon-text-red">renda</span></span>
              </h1>
            </div>
            <p className="text-lg text-white/60 mb-8 max-w-xl">
              A maior biblioteca de cortes prontos para TikTok, Reels e Shorts. Economize horas editando e poste vídeos virais todos os dias.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 mb-10">
              {[
                "Economize horas de edição",
                "Poste até 10 vídeos por dia",
                "Conteúdo pronto para viralizar",
                "Ideal para criadores e páginas de cortes"
              ].map((item, i) => (
                <div key={`hero-feature-${i}`} className="flex items-center gap-2 text-sm font-medium text-white/80">
                  <CheckCircle2 className="w-4 h-4 text-brand-red" />
                  {item}
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a href="#premium-plan" className="bg-brand-red hover:bg-red-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 red-glow">
                ACESSAR VIRALBOX <ChevronRight className="w-5 h-5" />
              </a>
              <a href="#planos" className="bg-white/5 hover:bg-white/10 border border-white/10 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2">
                VER PACKS DISPONÍVEIS
              </a>
            </div>

            <div className="flex flex-wrap gap-8 py-6 border-t border-white/5">
              <div>
                <div className="text-2xl font-impact text-white">mais de 40.000</div>
                <div className="text-xs text-white/40 uppercase tracking-wider">Vídeos disponíveis</div>
              </div>
              <div>
                <div className="text-2xl font-impact text-white">+5.000</div>
                <div className="text-xs text-white/40 uppercase tracking-wider">Criadores ativos</div>
              </div>
              <div>
                <div className="text-2xl font-impact text-white">+120</div>
                <div className="text-xs text-white/40 uppercase tracking-wider">Novos por semana</div>
              </div>
            </div>
            
            <p className="mt-6 text-sm text-white/50 italic">
              "Junte-se a mais de 5.000 criadores que já usam a ViralBox para crescer nas redes."
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden border border-white/10 shadow-2xl neon-border-red">
              <img 
                src="https://picsum.photos/seed/dashboard/1200/800" 
                alt="ViralBox Dashboard" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 bg-brand-red rounded-full flex items-center justify-center red-glow animate-pulse cursor-pointer">
                  <Play className="w-10 h-10 text-white fill-current" />
                </div>
              </div>
            </div>
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-brand-red/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-brand-red/20 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </section>

      {/* Video Preview Section */}
      <section className="py-24 px-6 relative overflow-hidden bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-red/10 border border-brand-red/20 text-brand-red text-[11px] font-black tracking-[0.2em] uppercase mb-6">
              <Smartphone className="w-4 h-4" /> EXPERIÊNCIA MOBILE FIRST
            </div>
            <h2 className="text-5xl md:text-8xl font-impact uppercase leading-none tracking-tighter mb-6">
              O QUE VOCÊ VAI <span className="text-brand-red neon-text-red">RECEBER</span>
            </h2>
            <p className="text-white/60 text-lg md:text-xl max-w-2xl">
              Toque nos vídeos abaixo para ver a qualidade cinematográfica dos nossos cortes. Vídeos prontos para viralizar.
            </p>
          </div>
          
          <div className="relative">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[120%] bg-brand-red/5 blur-[150px] -z-10 rounded-full" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6 lg:gap-12 items-center">
              {[
                { 
                  src: "/viral1.mp4", 
                  title: "Corte de Podcast com Legendas Dinâmicas",
                  delay: 0.1,
                  isLive: true,
                  likes: "12.4K",
                  comments: "842"
                },
                { 
                  src: "/viral2.mp4", 
                  title: "Corte de Filme com Alta Retenção e Trilha Sonora",
                  delay: 0.2,
                  featured: true,
                  likes: "45.2K",
                  comments: "2.1K"
                },
                { 
                  src: "/viral3.mp4", 
                  title: "Corte Motivacional com Edição Profissional",
                  delay: 0.3,
                  likes: "8.9K",
                  comments: "320"
                }
              ].map((video, i) => (
                <motion.div
                  key={`preview-video-${i}`}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: video.delay }}
                  className={`relative mx-auto w-full max-w-[320px] ${video.featured ? 'md:scale-110 md:z-10' : 'md:scale-95 opacity-80 hover:opacity-100 transition-opacity'}`}
                >
                  {/* Phone Frame */}
                  <div className="relative aspect-[9/19.5] bg-[#1a1a1a] rounded-[3rem] p-3 shadow-2xl border border-white/10 overflow-hidden">
                    {/* Speaker/Camera Notch */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-[#1a1a1a] rounded-b-2xl z-40 flex items-center justify-center">
                      <div className="w-12 h-1 bg-white/10 rounded-full" />
                    </div>

                    <div className="w-full h-full rounded-[2.2rem] overflow-hidden relative">
                      <VideoPreview 
                        src={video.src} 
                        index={i + 1} 
                        title={video.title}
                        isLive={video.isLive}
                        likes={video.likes}
                        comments={video.comments}
                      />
                    </div>
                  </div>
                  
                  {/* Reflection Effect */}
                  <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[80%] h-10 bg-brand-red/20 blur-2xl rounded-full -z-10" />
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-20 flex flex-col items-center gap-6">
            <a href="#premium-plan" className="bg-white text-black hover:bg-brand-red hover:text-white px-10 py-5 rounded-2xl font-black text-lg transition-all flex items-center gap-3 group">
              QUERO ACESSO A TODOS OS PACKS
              <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </a>
            <p className="text-white/40 text-sm font-bold flex items-center gap-2 uppercase tracking-widest">
              <Check className="w-4 h-4 text-brand-neon-green" /> +40.000 VÍDEOS DISPONÍVEIS
            </p>
          </div>
        </div>
      </section>

      {/* Categories Section (Library) */}
      <section id="packs" className="py-24 px-6 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">Biblioteca de cortes virais</h2>
            <p className="text-white/60 max-w-2xl mx-auto text-lg">
              A ViralBox possui uma biblioteca completa de vídeos virais prontos para postar. Os packs são organizados por categorias para facilitar a criação de páginas de cortes e conteúdo viral.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {CATEGORIES.map((cat, i) => (
              <motion.div 
                key={`cat-${i}`}
                className="group relative rounded-2xl overflow-hidden border border-white/5 bg-brand-card"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={cat.image} 
                    alt={cat.name} 
                    className="w-full h-full object-cover transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-bold mb-3 truncate">{cat.name}</h3>
                  <a href="#premium-plan" className="block w-full py-2 rounded-lg bg-white/5 hover:bg-brand-red text-white text-center text-xs font-bold transition-all border border-white/10">
                    VER PACK
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <p className="text-white/40 max-w-3xl mx-auto">
              Todos os vídeos são otimizados para TikTok, Reels e Shorts, permitindo que criadores postem vídeos virais todos os dias sem precisar editar.
            </p>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="como-funciona" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Como Funciona</h2>
            <p className="text-white/60">Siga 3 passos simples para começar a viralizar</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { icon: Play, title: "Escolha o pack", desc: "Navegue por dezenas de categorias e escolha os vídeos que mais combinam com seu perfil." },
              { icon: Download, title: "Baixe os cortes", desc: "Download instantâneo em alta qualidade, prontos para serem postados sem necessidade de edição." },
              { icon: TrendingUp, title: "Poste e Viralize", desc: "Suba os vídeos no TikTok, Reels ou Shorts e veja seu engajamento decolar todos os dias." }
            ].map((step, i) => (
              <div key={`how-it-works-step-${i}`} className="text-center group">
                <div className="w-20 h-20 mx-auto bg-white/5 border border-white/10 rounded-3xl flex items-center justify-center mb-6 group-hover:bg-brand-red/10 group-hover:border-brand-red/50 transition-all group-hover:shadow-[0_0_20px_rgba(255,0,60,0.3)]">
                  <step.icon className="w-10 h-10 text-brand-red" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{i + 1}. {step.title}</h3>
                <p className="text-white/60 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guarantee Section (Neon Green) */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-brand-neon-green/5 border-2 border-brand-neon-green/30 rounded-[2.5rem] p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 neon-border-green"
          >
            <div className="w-24 h-24 md:w-32 md:h-32 bg-brand-neon-green/20 rounded-full flex items-center justify-center flex-shrink-0 shadow-[0_0_30px_rgba(57,255,20,0.3)]">
              <ShieldCheck className="w-12 h-12 md:w-16 md:h-16 text-brand-neon-green" />
            </div>
            <div className="text-center md:text-left">
              <h3 className="text-3xl md:text-4xl font-display font-bold mb-4 text-brand-neon-green neon-text-green">Compra 100% Segura</h3>
              <p className="text-lg text-white/80 leading-relaxed mb-6">
                Sua satisfação é nossa prioridade. Se você não gostar do conteúdo ou achar que não é para você, oferecemos <span className="text-brand-neon-green font-bold">7 dias de garantia incondicional</span>. Devolvemos seu dinheiro sem perguntas.
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-4">
                <div className="flex items-center gap-2 px-4 py-2 bg-brand-neon-green/10 rounded-full text-brand-neon-green text-sm font-bold">
                  <RotateCcw className="w-4 h-4" /> REEMBOLSO GARANTIDO
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-brand-neon-green/10 rounded-full text-brand-neon-green text-sm font-bold">
                  <ShieldCheck className="w-4 h-4" /> AMBIENTE SEGURO
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">
              Por que escolher a <span className="text-brand-red neon-text-red">ViralBox</span>?
            </h2>
            <h3 className="text-xl md:text-2xl text-white font-bold mb-4">
              A forma mais rápida de postar vídeos virais todos os dias sem perder horas editando.
            </h3>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              A ViralBox reúne cortes virais prontos organizados nas categorias que mais performam nas redes sociais. Basta baixar e postar.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { 
                icon: Clock, 
                title: "Economize horas de edição", 
                desc: "Não perca tempo procurando conteúdo ou editando vídeos. Basta baixar e postar." 
              },
              { 
                icon: Zap, 
                title: "Conteúdo selecionado para viralizar", 
                desc: "Os cortes são escolhidos com base em formatos que realmente performam nas redes sociais." 
              },
              { 
                icon: RotateCcw, 
                title: "Packs atualizados constantemente", 
                desc: "Novos vídeos são adicionados toda semana para você nunca ficar sem conteúdo." 
              },
              { 
                icon: Smartphone, 
                title: "Biblioteca organizada por categorias virais", 
                desc: "Acesse facilmente cortes de comédia, podcasts, filmes, motivação, futebol, animes e muito mais." 
              },
              { 
                icon: TrendingUp, 
                title: "Ideal para páginas de cortes", 
                desc: "Perfeito para quem quer criar páginas virais e crescer rapidamente nas redes." 
              },
              { 
                icon: Smartphone, 
                title: "Otimizado para TikTok, Reels e Shorts", 
                desc: "Todos os vídeos estão no formato vertical 9:16 para melhor desempenho nas plataformas." 
              },
              { 
                icon: Play, 
                title: "Poste vídeos todos os dias", 
                desc: "Com acesso à biblioteca de packs você pode manter consistência e publicar conteúdo diariamente." 
              }
            ].map((benefit, i) => (
              <motion.div
                key={`benefit-card-${i}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-8 rounded-3xl border border-white/5 hover:border-brand-red/30 transition-all group"
              >
                <div className="w-14 h-14 rounded-2xl bg-brand-red/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(255,0,60,0.1)]">
                  <benefit.icon className="w-7 h-7 text-brand-red" />
                </div>
                <h4 className="text-xl font-bold mb-3">{benefit.title}</h4>
                <p className="text-white/50 leading-relaxed text-sm">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="planos" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">Escolha o plano ideal para crescer nas redes sociais</h2>
            <p className="text-xl text-white/60 mb-8 max-w-2xl mx-auto">
              Acesse centenas de vídeos virais prontos para postar no TikTok, Reels e Shorts.
            </p>
            
            <div className="flex flex-col items-center gap-6">
              <div className="flex items-center gap-2 text-brand-red font-bold">
                <Users className="w-5 h-5" /> +5.000 criadores já utilizam a ViralBox para crescer nas redes.
              </div>
              
              <div className="flex flex-wrap justify-center gap-6 text-sm text-white/50">
                <div className="flex items-center gap-2"><Check className="w-4 h-4 text-brand-neon-green" /> Acesso imediato após pagamento</div>
                <div className="flex items-center gap-2"><Check className="w-4 h-4 text-brand-neon-green" /> Cancelamento fácil a qualquer momento</div>
                <div className="flex items-center gap-2"><Check className="w-4 h-4 text-brand-neon-green" /> Pagamento 100% seguro</div>
              </div>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-20">
            {/* Basic Plan */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="glass-card rounded-[2.5rem] p-10 flex flex-col border border-white/10 relative"
            >
              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-2">PLANO BÁSICO</h3>
                <p className="text-white/50 text-sm mb-6">Ideal para quem quer começar páginas de cortes.</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-bold">R$9,90</span>
                  <span className="text-white/50">/mês</span>
                </div>
              </div>
              
              <ul className="space-y-4 mb-10 flex-grow">
                {[
                  "Acesso parcial à biblioteca",
                  "Cortes do Ruyter",
                  "Cortes de comédia",
                  "Cortes de academia",
                  "Cortes do Marçal",
                  "Cortes dos Simpsons",
                  "Cortes de Rick and Morty",
                  "Atualizações semanais",
                  "Downloads ilimitados",
                  "Qualidade Full HD / 4K",
                  "Suporte vitalício"
                ].map((item, i) => (
                  <li key={`basic-plan-item-${i}`} className="flex items-center gap-3 text-sm text-white/80">
                    <CheckCircle2 className="w-5 h-5 text-brand-red" />
                    {item}
                  </li>
                ))}
              </ul>
              
              <button className="w-full py-5 rounded-2xl border border-white/10 hover:bg-white/5 font-bold text-lg transition-all hover:border-brand-red/50">
                ASSINAR PLANO BÁSICO
              </button>
            </motion.div>
            
            {/* Premium Plan */}
            <motion.div 
              id="premium-plan"
              whileHover={{ y: -10 }}
              className="bg-brand-red rounded-[2.5rem] p-10 flex flex-col relative overflow-hidden red-glow border-2 border-white/20 scroll-mt-24"
            >
              <div className="absolute top-6 right-6 bg-white text-brand-red text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-wider shadow-xl animate-bounce">
                🔥 MAIS VENDIDO
              </div>
              
              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-2">PLANO PREMIUM</h3>
                <p className="text-white/90 text-sm mb-6 font-medium">Plano escolhido pela maioria dos criadores.</p>
                
                <div className="mb-2">
                  <span className="text-white/60 line-through text-lg">De R$67,00</span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-bold">R$27,90</span>
                  <span className="text-white/70">/mês</span>
                </div>
              </div>
              
              <ul className="space-y-4 mb-8 flex-grow">
                {[
                  "Acesso TOTAL a todos os packs",
                  "Todas as 16+ categorias",
                  "Cortes de filmes e séries",
                  "Cortes de animes e futebol",
                  "Cortes motivacionais e podcasts",
                  "Atualizações semanais",
                  "Qualidade Full HD / 4K",
                  "Acesso antecipado a novos packs",
                  "Suporte prioritário"
                ].map((item, i) => (
                  <li key={`premium-plan-item-${i}`} className="flex items-center gap-3 text-sm text-white font-medium">
                    <CheckCircle2 className="w-5 h-5 text-white/80" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="bg-black/20 rounded-2xl p-6 mb-8 border border-white/10">
                <h4 className="text-sm font-black uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Gift className="w-4 h-4" /> BÔNUS EXCLUSIVOS
                </h4>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2 text-sm font-bold">🎁 Packs surpresa exclusivos</li>
                  <li className="flex items-center gap-2 text-sm font-bold">🎁 PREMIO SURPRESA!</li>
                </ul>
              </div>
              
              <button className="w-full py-5 rounded-2xl bg-white text-brand-red font-black text-xl transition-all hover:scale-[1.02] active:scale-95 shadow-[0_0_30px_rgba(255,255,255,0.4)]">
                ACESSAR TODOS OS PACKS
              </button>
            </motion.div>
          </div>

          {/* Comparison Table */}
          <div className="max-w-4xl mx-auto mt-24">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold">Comparação entre Planos</h3>
            </div>
            
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-brand-card">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="p-6 text-white/40 font-bold uppercase text-xs tracking-widest">Recurso</th>
                    <th className="p-6 text-center font-bold">Básico</th>
                    <th className="p-6 text-center font-bold text-brand-red">Premium</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  <tr className="border-b border-white/5">
                    <td className="p-6 text-white/60">Acesso à Biblioteca</td>
                    <td className="p-6 text-center">Parcial</td>
                    <td className="p-6 text-center font-bold text-brand-red">Total</td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="p-6 text-white/60">Categorias de Packs</td>
                    <td className="p-6 text-center">6 Categorias</td>
                    <td className="p-6 text-center font-bold text-brand-red">16+ Categorias</td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="p-6 text-white/60">Novos Packs</td>
                    <td className="p-6 text-center text-white/40">Padrão</td>
                    <td className="p-6 text-center font-bold text-brand-red">Antecipado</td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="p-6 text-white/60">Suporte</td>
                    <td className="p-6 text-center">E-mail</td>
                    <td className="p-6 text-center font-bold text-brand-red">Prioritário</td>
                  </tr>
                  <tr>
                    <td className="p-6 text-white/60">Bônus Exclusivos</td>
                    <td className="p-6 text-center"><Lock className="w-4 h-4 mx-auto text-white/20" /></td>
                    <td className="p-6 text-center font-bold text-brand-red"><Check className="w-5 h-5 mx-auto" /></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">O que dizem nossos membros</h2>
            <div className="flex justify-center gap-1 mb-2">
              {[1, 2, 3, 4, 5].map(i => <Star key={`star-rating-${i}`} className="w-5 h-5 text-yellow-500 fill-current" />)}
            </div>
            <p className="text-white/60">Mais de 5.000 criadores já estão lucrando</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <div key={`testimonial-item-${i}`} className="glass-card p-8 rounded-3xl">
                <div className="flex items-center gap-4 mb-6">
                  <img src={`https://i.pravatar.cc/100?u=${i+10}`} className="w-12 h-12 rounded-full" referrerPolicy="no-referrer" />
                  <div>
                    <h4 className="font-bold">{t.name}</h4>
                    <p className="text-xs text-brand-red font-bold uppercase tracking-wider neon-text-red">{t.role}</p>
                  </div>
                </div>
                <p className="text-white/70 italic leading-relaxed">"{t.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 px-6 relative overflow-hidden">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-brand-red text-xs font-bold mb-4">
              <HelpCircle className="w-3 h-3" /> DÚVIDAS FREQUENTES
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Perguntas <span className="text-brand-red neon-text-red">Recentes</span>
            </h2>
            <p className="text-white/60">Tudo o que você precisa saber para começar a viralizar hoje mesmo.</p>
          </div>

          <div className="space-y-4">
            {FAQ_ITEMS.map((item, i) => (
              <motion.div 
                key={`faq-item-${i}`}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-2xl border border-white/5 bg-brand-card overflow-hidden transition-all duration-300 hover:border-brand-red/30"
              >
                <button 
                  onClick={() => setOpenFaqIndex(openFaqIndex === i ? null : i)}
                  className="w-full p-6 flex items-center justify-between text-left group"
                >
                  <span className={`text-lg font-bold transition-colors ${openFaqIndex === i ? 'text-brand-red' : 'text-white/90'}`}>
                    {item.question}
                  </span>
                  <div className={`p-2 rounded-lg transition-all ${openFaqIndex === i ? 'bg-brand-red text-white rotate-180' : 'bg-white/5 text-white/40 group-hover:text-white'}`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>
                
                <AnimatePresence>
                  {openFaqIndex === i && (
                    <motion.div
                      key={`faq-content-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 text-white/60 leading-relaxed border-t border-white/5 pt-4">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Background Glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-red/5 rounded-full blur-[120px] -z-10" />
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-red/10 -z-10" />
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-7xl font-impact uppercase mb-8 tracking-tight">Comece a postar vídeos virais hoje</h2>
          <p className="text-xl text-white/60 mb-10">
            Não perca mais tempo editando. Tenha acesso à maior biblioteca de cortes do Brasil e comece a crescer agora.
          </p>
          <a href="#premium-plan" className="bg-brand-red hover:bg-red-700 text-white px-12 py-6 rounded-2xl font-bold text-2xl transition-all red-glow-hover flex items-center justify-center gap-3 mx-auto max-w-fit">
            ACESSAR VIRALBOX AGORA <Zap className="w-6 h-6 fill-current" />
          </a>
          <p className="mt-6 text-sm text-white/40 flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4" /> Cancelamento fácil a qualquer momento
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <img 
                src="https://i.ibb.co/wNkD8DRg/Lucid-Origin-A-stunning-and-vibrant-cinematic-photo-of-Mysteri-3-2.jpg" 
                alt="ViralBox Logo" 
                className="w-10 h-10 object-cover rounded-lg shadow-[0_0_10px_rgba(255,0,60,0.5)]"
                referrerPolicy="no-referrer"
              />
              <span className="text-2xl font-display font-bold tracking-tighter">VIRAL<span className="text-brand-red neon-text-red">BOX</span></span>
            </div>
            <p className="text-white/50 max-w-sm mb-8">
              A ViralBox é a plataforma líder em packs de vídeos virais para criadores de conteúdo que buscam escala e rapidez nas redes sociais.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-red transition-all"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-red transition-all"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-red transition-all"><Youtube className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-red transition-all"><MessageSquare className="w-5 h-5" /></a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6">Links Úteis</h4>
            <ul className="space-y-4 text-sm text-white/50">
              <li><a href="#" className="hover:text-white transition-colors">Termos de Uso</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Política de Privacidade</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Suporte</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-6">Contato</h4>
            <ul className="space-y-4 text-sm text-white/50">
              <li>suporte@viralbox.com.br</li>
              <li>WhatsApp: (11) 99999-9999</li>
              <li>Atendimento: Seg a Sex, 9h às 18h</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 text-center text-xs text-white/30">
          © 2024 ViralBox. Todos os direitos reservados.
        </div>
      </footer>

      {/* Purchase Popup */}
      <AnimatePresence>
        {showPopup && (
          <div key="purchase-popup-overlay" className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              key="purchase-popup-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPopup(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              key="purchase-popup-content"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-brand-card border border-white/10 rounded-[2.5rem] p-8 md:p-12 shadow-2xl overflow-hidden"
            >
              {/* Decorative background */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-red/20 blur-3xl rounded-full -mr-16 -mt-16" />
              
              <button 
                onClick={() => setShowPopup(false)}
                className="absolute top-6 right-6 p-2 text-white/40 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="text-center">
                <div className="mb-8 flex justify-center">
                  <img 
                    src="https://i.ibb.co/wNkD8DRg/Lucid-Origin-A-stunning-and-vibrant-cinematic-photo-of-Mysteri-3-2.jpg" 
                    alt="ViralBox Logo" 
                    className="w-24 h-24 object-cover rounded-3xl shadow-[0_0_30px_rgba(255,0,60,0.4)] rotate-3 border-2 border-brand-red"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                  OFERTA <span className="text-brand-red">EXCLUSIVA</span>
                </h2>
                
                <p className="text-white/60 mb-8 text-lg">
                  Não deixe sua página parada. Garanta agora o acesso à maior biblioteca de vídeos virais do Brasil com condições especiais.
                </p>

                <div className="bg-white/5 rounded-2xl p-6 mb-8 border border-white/5">
                  <div className="text-sm text-white/40 uppercase tracking-widest mb-1">A partir de apenas</div>
                  <div className="text-4xl font-impact text-white">R$ 27,90</div>
                  <div className="text-xs text-brand-red font-bold mt-2 flex items-center justify-center gap-1">
                    <Clock className="w-3 h-3" /> OFERTA POR TEMPO LIMITADO
                  </div>
                </div>

                <a 
                  href="#premium-plan" 
                  onClick={() => setShowPopup(false)}
                  className="block w-full py-5 rounded-2xl bg-brand-red hover:bg-red-700 text-white font-bold text-xl transition-all red-glow flex items-center justify-center gap-3"
                >
                  QUERO MEU ACESSO AGORA <ChevronRight className="w-6 h-6" />
                </a>
                
                <p className="mt-6 text-xs text-white/30">
                  Liberação imediata após o pagamento.
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
