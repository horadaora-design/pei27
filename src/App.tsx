import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  ChevronDown, 
  Download, 
  FileText, 
  ShieldCheck, 
  Users, 
  BookOpen, 
  Scale, 
  Globe, 
  Gavel,
  Puzzle,
  Zap,
  Sprout,
  Accessibility,
  Star,
  Lock,
  Gift
} from 'lucide-react';

const TopBar = () => (
  <div className="bg-blue-brand text-white text-center py-2.5 px-5 text-sm font-medium tracking-wide">
    🚨 <span className="text-gold-light font-bold">LANÇAMENTO 2026</span> — Único material do mercado atualizado com o <span className="text-gold-light font-bold">Decreto nº 12.773/2025</span> e alinhado à BNCC
  </div>
);

const Hero = () => (
  <section className="relative bg-ink text-white overflow-hidden pt-24 pb-20 px-6">
    <div className="absolute inset-0 opacity-40">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_50%,rgba(26,58,107,0.6)_0%,transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_80%_at_10%_80%,rgba(26,94,56,0.3)_0%,transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_40%_at_90%_10%,rgba(74,31,124,0.3)_0%,transparent_50%)]" />
    </div>
    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
    
    <div className="relative max-w-5xl mx-auto text-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="inline-flex items-center gap-2 bg-gold/15 border border-gold/40 text-gold-light px-4 py-1.5 rounded-full text-xs font-bold tracking-[0.15em] uppercase font-mono mb-8"
      >
        <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
        Educação Especial Inclusiva 2026
      </motion.div>
      
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="font-serif text-5xl md:text-7xl lg:text-8xl font-black leading-[1.05] tracking-tight mb-4"
      >
        <span className="italic text-gold-light">150 PEIs</span> prontos<br />para usar amanhã
      </motion.h1>
      
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto font-light leading-relaxed mb-10"
      >
        Planos Educacionais Individualizados completos, atualizados com o Decreto nº 12.773/2025 e totalmente alinhados à BNCC — para TEA, TDAH, Deficiência Intelectual e Deficiência Física/Motora.
      </motion.p>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="relative w-full max-w-4xl mx-auto mb-12"
      >
        <div className="absolute inset-0 bg-blue-brand/20 blur-3xl -z-10" />
        <img 
          src="https://digitallfp.wordpress.com/wp-content/uploads/2026/02/mockup-1.png" 
          alt="Mockup dos 150 PEIs"
          className="w-full h-auto"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="flex flex-wrap justify-center gap-3 mb-12"
      >
        {[
          { color: 'bg-green-500', text: 'Decreto 12.773/2025' },
          { color: 'bg-blue-500', text: 'BNCC — 10 Competências' },
          { color: 'bg-orange-500', text: '4 Níveis de Ensino' },
          { color: 'bg-pink-500', text: '4 Condições Contempladas' },
          { color: 'bg-purple-500', text: 'Formato .docx editável' },
        ].map((badge, i) => (
          <div key={i} className="flex items-center gap-2 bg-white/10 border border-white/15 text-white/90 px-3.5 py-1.5 rounded-full text-sm font-medium backdrop-blur-sm">
            <div className={`w-2 h-2 rounded-full ${badge.color}`} />
            {badge.text}
          </div>
        ))}
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="flex flex-col items-center gap-3"
      >
        <a 
          href="#oferta" 
          className="group relative inline-flex items-center gap-3 bg-gradient-to-r from-gold via-[#e8c060] to-gold text-ink font-bold text-xl px-12 py-5 rounded-xl shadow-[0_4px_40px_rgba(201,168,76,0.5)] hover:shadow-[0_10px_50px_rgba(201,168,76,0.7)] hover:-translate-y-1 hover:scale-[1.02] transition-all duration-300"
        >
          <Download className="w-6 h-6" />
          Quero os 150 PEIs agora
        </a>
        <p className="text-xs text-white/40 tracking-wide uppercase">
          🔒 Pagamento único · Acesso imediato · Formato Word editável
        </p>
      </motion.div>
    </div>
  </section>
);

const Stats = () => (
  <div className="bg-blue-brand py-12 px-6">
    <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
      {[
        { value: '150', label: 'PEIs completos\nprontos para uso' },
        { value: '14', label: 'Seções por PEI\nestruturadas e editáveis' },
        { value: '10', label: 'Competências Gerais\nda BNCC mapeadas' },
        { value: '4', label: 'Níveis de ensino\nda EI ao Ensino Médio' },
      ].map((stat, i) => (
        <motion.div 
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className="bg-white/5 p-8 text-center rounded-lg hover:bg-white/10 transition-colors"
        >
          <div className="font-serif text-5xl font-black text-gold-light leading-none mb-2">{stat.value}</div>
          <div className="text-sm text-white/65 whitespace-pre-line">{stat.label}</div>
        </motion.div>
      ))}
    </div>
  </div>
);

const Conditions = () => (
  <section className="bg-cream py-20 px-6">
    <div className="max-w-5xl mx-auto">
      <div className="text-sm font-mono font-medium text-slate-500 uppercase tracking-widest mb-3">Condições atendidas</div>
      <h2 className="font-serif text-4xl md:text-5xl font-bold text-ink mb-4">Um PEI para <span className="italic text-blue-mid">cada estudante</span></h2>
      <p className="text-lg text-slate-500 max-w-xl font-light mb-12">Cada conjunto de PEIs foi desenvolvido considerando as especificidades de cada condição em cada faixa etária, com objetivos, estratégias e avaliações diferenciados.</p>
      
      <div className="grid md:grid-cols-2 gap-5">
        {[
          {
            icon: <Puzzle className="w-8 h-8 text-[#1b6ca8]" />,
            title: 'TEA — Transtorno do Espectro Autista',
            count: '38 PEIs',
            color: 'border-[#1b6ca8]',
            bg: 'bg-[#daeaf7]',
            desc: 'Fundamentados na Lei nº 12.764/2012 e no Decreto 12.773/2025, com estratégias de CAA, ensino estruturado e regulação sensorial.',
            features: ['Agendas visuais e pictogramas (PECS)', 'Comunicação Aumentativa e Alternativa (CAA)', 'Regulação sensorial e rotinas previsíveis', 'Objetivos alinhados às 10 CGs da BNCC']
          },
          {
            icon: <Zap className="w-8 h-8 text-[#1e6b3a]" />,
            title: 'TDAH — Déficit de Atenção e Hiperatividade',
            count: '38 PEIs',
            color: 'border-[#1e6b3a]',
            bg: 'bg-[#d5ede0]',
            desc: 'Estratégias para autorregulação, organização e funções executivas, com foco em desempenho acadêmico e qualidade de vida escolar.',
            features: ['Temporizadores visuais e brain breaks', 'Checklists, mapas mentais e organização', 'Avaliações adaptadas sem pressão de tempo', 'Metas de autorregulação por bimestre']
          },
          {
            icon: <Sprout className="w-8 h-8 text-[#6a1b9a]" />,
            title: 'DI — Deficiência Intelectual',
            count: '37 PEIs',
            color: 'border-[#6a1b9a]',
            bg: 'bg-[#ead5f5]',
            desc: 'Baseados na LBI e no Decreto 12.773/2025, com foco em letramento e numeracia funcional, autonomia e vida na comunidade.',
            features: ['Materiais concretos e ensino funcional', 'Adaptação curricular sem exclusão do conhecimento', 'Habilidades adaptativas e pré-vocacionais', 'Avaliação formativa e portfólio']
          },
          {
            icon: <Accessibility className="w-8 h-8 text-[#b5271e]" />,
            title: 'DFM — Deficiência Física / Motora',
            count: '37 PEIs',
            color: 'border-[#b5271e]',
            bg: 'bg-[#f5d5d4]',
            desc: 'Com foco em acessibilidade plena, tecnologia assistiva e participação integral no currículo, conforme a LBI e o Decreto 12.773/2025.',
            features: ['Tecnologia assistiva: voz, rastreador ocular, TA', 'Profissional de apoio conforme Art. 14 do Decreto', 'Plano de evacuação acessível obrigatório', 'Acesso pleno ao currículo BNCC sem redução']
          }
        ].map((cond, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={`bg-white rounded-xl p-8 border-t-4 ${cond.color} shadow-lg shadow-black/5 hover:-translate-y-1 transition-all`}
          >
            <div className="mb-4">{cond.icon}</div>
            <h3 className="font-serif text-xl font-bold text-ink mb-1">{cond.title}</h3>
            <div className={`inline-block font-mono text-[11px] font-bold px-2.5 py-1 rounded-full mb-3 ${cond.bg} ${cond.color.replace('border', 'text')}`}>
              {cond.count}
            </div>
            <p className="text-sm text-slate-500 leading-relaxed mb-4">{cond.desc}</p>
            <div className="space-y-2">
              {cond.features.map((feat, j) => (
                <div key={j} className="flex items-start gap-2 text-xs text-slate-700">
                  <CheckCircle2 className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${cond.color.replace('border', 'text')}`} />
                  {feat}
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const InsideContent = () => (
  <section className="py-20 px-6 bg-white">
    <div className="max-w-5xl mx-auto">
      <div className="text-sm font-mono font-medium text-slate-500 uppercase tracking-widest mb-3">Estrutura do documento</div>
      <h2 className="font-serif text-4xl md:text-5xl font-bold text-ink mb-4">O que tem <span className="italic text-blue-mid">dentro de cada PEI</span></h2>
      <p className="text-lg text-slate-500 max-w-xl font-light mb-12">14 seções estruturadas, prontas para preencher, adaptar e entregar.</p>
      
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { num: '01', title: 'Identificação Completa', desc: 'Dados do estudante, nível, condição, profissional de apoio (Decreto 12.773/2025) e espaço para informações escolares.' },
          { num: '02', title: 'Badge de Conformidade Legal', desc: 'Destaque visual com todos os marcos legais: Decreto 12.773/2025, BNCC, LBI e LDBEN. Validação imediata.' },
          { num: '03', title: 'Perfil Funcional', desc: 'Características específicas da condição sem exigência de laudo médico — conforme o Decreto 12.773/2025.' },
          { num: '04', title: 'Alinhamento à BNCC', desc: 'Campos de Experiência (EI) ou Áreas do Conhecimento por nível, com as Competências Gerais priorizadas.' },
          { num: '05', title: 'Objetivos Educacionais', desc: '5 objetivos por nível e condição, com referência explícita às Competências Gerais da BNCC (CG1 a CG10).' },
          { num: '06', title: 'Estratégias Pedagógicas', desc: '10 estratégias e adaptações curriculares específicas para cada condição, baseadas em evidências.' },
          { num: '07', title: 'Avaliação Diferenciada', desc: '5 estratégias de avaliação adaptada por condição, com portfólio, observação e instrumentos funcionais.' },
          { num: '08', title: 'Equipe Multidisciplinar', desc: 'Profissionais listados com formação exigida pelo Decreto 12.773/2025 (AEE: 360h; Apoio: 180h).' },
          { num: '09', title: 'Tecnologia Assistiva & SRM', desc: 'Recursos e equipamentos específicos, incluindo PDDE-SRM e sala de recursos multifuncionais.' },
          { num: '10', title: 'Metas Bimestrais 2026', desc: 'Tabela com 4 bimestres, foco pedagógico, meta principal e campo de resultado: atingido / parcial / não atingido.' },
          { num: '11', title: 'Participação da Família', desc: 'Campo obrigatório (Decreto 12.773/2025) para registrar participação, data e estratégias acordadas em casa.' },
          { num: '12', title: 'Observações & Assinaturas', desc: 'Espaço de registro pedagógico e campo de assinatura triplo: professor AEE, família e coordenação.' },
        ].map((item, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="p-6 rounded-xl bg-white border border-slate-100 hover:border-gold hover:-translate-y-1 transition-all shadow-sm"
          >
            <div className="font-serif text-4xl font-black text-cream leading-none mb-3">{item.num}</div>
            <h3 className="text-base font-bold text-ink mb-1.5">{item.title}</h3>
            <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const LegalStrip = () => (
  <div className="bg-gradient-to-br from-[#0d2545] via-blue-brand to-[#0d1f3c] py-20 px-6 text-white">
    <div className="max-w-5xl mx-auto">
      <h2 className="font-serif text-3xl md:text-5xl font-bold mb-10">Totalmente atualizado com a<br /><span className="text-gold-light italic">legislação vigente em 2026</span></h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {[
          { icon: <Scale />, title: 'Decreto 12.773/2025', desc: 'Política Nacional de Educação Especial Inclusiva — PEI e PAEE como instrumentos obrigatórios. AEE sem exigência de laudo.' },
          { icon: <BookOpen />, title: 'BNCC — 10 CGs', desc: 'Todos os objetivos educacionais referenciam explicitamente as 10 Competências Gerais da Base Nacional Comum Curricular.' },
          { icon: <Gavel />, title: 'LBI — Lei 13.146/2015', desc: 'Lei Brasileira de Inclusão: acessibilidade plena, tecnologia assistiva, profissional de apoio e adaptações razoáveis.' },
          { icon: <ShieldCheck />, title: 'LDBEN — Lei 9.394/1996', desc: 'Artigos 58 a 60 da Lei de Diretrizes e Bases da Educação Nacional — Educação Especial como modalidade transversal.' },
          { icon: <Globe />, title: 'Convenção ONU', desc: 'Convenção Internacional sobre os Direitos das Pessoas com Deficiência, com status de emenda constitucional no Brasil.' },
          { icon: <FileText />, title: 'Resolução CNE/CEB 4/2009', desc: 'Diretrizes Operacionais para o Atendimento Educacional Especializado na Educação Básica — referência para o AEE.' },
        ].map((item, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-colors"
          >
            <div className="text-gold-light mb-3">{React.cloneElement(item.icon as React.ReactElement, { size: 24 })}</div>
            <h3 className="text-sm font-bold text-gold-light mb-2 font-mono tracking-wider uppercase">{item.title}</h3>
            <p className="text-xs text-white/60 leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);

const BNCC = () => (
  <section className="bg-paper py-20 px-6">
    <div className="max-w-5xl mx-auto">
      <div className="text-sm font-mono font-medium text-slate-500 uppercase tracking-widest mb-3">Base Nacional Comum Curricular</div>
      <h2 className="font-serif text-4xl md:text-5xl font-bold text-ink mb-4">Objetivos referenciados às<br /><span className="italic text-blue-mid">10 Competências Gerais</span></h2>
      <p className="text-lg text-slate-500 max-w-xl font-light mb-12">Cada objetivo educacional indica explicitamente quais Competências Gerais da BNCC estão sendo desenvolvidas.</p>
      
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-10">
        {[
          'Conhecimento', 'Pensamento Científico', 'Repertório Cultural', 'Comunicação', 'Cultura Digital',
          'Trabalho e Vida', 'Argumentação', 'Autoconhecimento', 'Empatia e Cooperação', 'Responsabilidade'
        ].map((label, i) => (
          <div key={i} className="bg-white border border-slate-100 rounded-xl p-4 text-center hover:bg-blue-brand hover:text-white group transition-all cursor-default">
            <div className="font-serif text-2xl font-black text-blue-mid group-hover:text-white leading-none mb-1.5 transition-colors">CG{i+1}</div>
            <div className="text-[10px] text-slate-500 group-hover:text-white/80 leading-tight transition-colors">{label}</div>
          </div>
        ))}
      </div>
      
      <div className="bg-white rounded-xl border border-slate-100 p-6 flex items-start gap-4">
        <div className="text-2xl shrink-0">💡</div>
        <p className="text-sm text-slate-700 leading-relaxed">
          <strong>Exemplo real do material:</strong> "Desenvolver a comunicação funcional por meio de CAA e pictogramas, alinhada ao Campo de Experiência 'Escuta, fala, pensamento e imaginação' — <strong>CG4 | CG8 | CG9</strong> (BNCC-EI)." Cada objetivo é assim: específico, rastreável e alinhado à BNCC.
        </p>
      </div>
    </div>
  </section>
);

const Levels = () => (
  <section className="bg-cream py-20 px-6">
    <div className="max-w-5xl mx-auto">
      <div className="text-sm font-mono font-medium text-slate-500 uppercase tracking-widest mb-3">Faixas etárias</div>
      <h2 className="font-serif text-4xl md:text-5xl font-bold text-ink mb-12">Da Educação Infantil<br /><span className="italic text-blue-mid">ao Ensino Médio</span></h2>
      
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { abbr: 'EI', name: 'Educação Infantil', age: '0 a 5 anos', items: ['5 Campos de Experiência', '6 Direitos de Aprendizagem', 'Foco em vínculo e linguagem', 'Estratégias lúdicas e sensoriais'] },
          { abbr: 'EFI', name: 'Fund. I', age: '6 a 10 anos', items: ['4 Áreas do Conhecimento', 'Letramento e numeracia', 'Socialização e autonomia', 'Adaptações curriculares ativas'] },
          { abbr: 'EFII', name: 'Fund. II', age: '11 a 14 anos', items: ['Componentes por área', 'Habilidades pré-vocacionais', 'Tecnologias digitais (CG5)', 'Projeto de vida incipiente'] },
          { abbr: 'EM', name: 'Ensino Médio', age: '15 a 17 anos', items: ['Itinerários formativos', 'Preparação para o trabalho', 'Autodeterminação e autonomia', 'Transição pós-escolar'] },
        ].map((level, i) => (
          <div key={i} className="bg-white rounded-xl overflow-hidden shadow-md hover:-translate-y-1 transition-transform">
            <div className="bg-ink text-white p-5">
              <div className="font-mono text-[10px] opacity-50 uppercase tracking-widest">{level.abbr}</div>
              <h3 className="font-serif text-lg font-bold my-1">{level.name}</h3>
              <div className="text-xs text-gold-light font-medium">{level.age}</div>
            </div>
            <div className="p-5 space-y-2">
              {level.items.map((item, j) => (
                <div key={j} className="flex items-start gap-2 text-xs text-slate-700">
                  <span className="text-gold mt-0.5">→</span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Bonuses = () => (
  <section className="bg-white py-20 px-6">
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <div className="text-sm font-mono font-medium text-slate-500 uppercase tracking-widest mb-3 flex items-center justify-center gap-2">
          <Gift size={16} className="text-gold" /> BÔNUS EXCLUSIVOS
        </div>
        <h2 className="font-serif text-4xl md:text-6xl font-bold text-ink mb-4">Você leva muito mais<br />do que 150 PEIs</h2>
        <p className="text-lg text-slate-500 max-w-2xl mx-auto font-light">Junto com os 150 PEIs, você recebe 4 materiais extras — prontos para usar, sem custo adicional.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Bonus 01 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-paper rounded-2xl overflow-hidden border border-slate-100 shadow-sm flex flex-col"
        >
          <div className="bg-ink relative overflow-hidden aspect-[16/10] flex items-center justify-center">
            <img 
              src="https://digitallfp.wordpress.com/wp-content/uploads/2026/02/bonus-1-1.png" 
              alt="Bônus 01 - Checklist de Acessibilidade" 
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-4 left-4">
              <div className="text-[10px] font-mono text-gold-light/60 uppercase tracking-widest mb-1">BÔNUS 01</div>
            </div>
          </div>
          <div className="p-8 flex-1 flex flex-col">
            <h3 className="text-xl font-bold text-ink mb-4">Checklist de Acessibilidade Escolar</h3>
            <p className="text-sm text-slate-600 mb-6 flex-1">Lista prática e completa para verificar se a escola está cumprindo a LBI e o Decreto 12.773/2025 — estrutura física, materiais, atendimento e tecnologia assistiva.</p>
            <div className="space-y-2 mb-6">
              <div className="flex items-center gap-2 text-xs text-slate-500"><CheckCircle2 size={12} className="text-gold" /> Formato .docx</div>
              <div className="flex items-center gap-2 text-xs text-slate-500"><CheckCircle2 size={12} className="text-gold" /> Editável</div>
              <div className="flex items-center gap-2 text-xs text-slate-500"><CheckCircle2 size={12} className="text-gold" /> LBI · Decreto 12.773/2025</div>
            </div>
            <div className="flex items-center justify-between pt-6 border-t border-slate-100">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Valor: <span className="text-red-500 line-through">R$ 27,00</span></div>
              <div className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">GRÁTIS</div>
            </div>
          </div>
        </motion.div>

        {/* Bonus 02 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="bg-paper rounded-2xl overflow-hidden border border-slate-100 shadow-sm flex flex-col"
        >
          <div className="bg-ink relative overflow-hidden aspect-[16/10] flex items-center justify-center">
            <img 
              src="https://digitallfp.wordpress.com/wp-content/uploads/2026/02/bonus-2-1.png" 
              alt="Bônus 02 - Guia de Reunião com a Família" 
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-4 left-4">
              <div className="text-[10px] font-mono text-gold-light/60 uppercase tracking-widest mb-1">BÔNUS 02</div>
            </div>
          </div>
          <div className="p-8 flex-1 flex flex-col">
            <h3 className="text-xl font-bold text-ink mb-4">Guia de Reunião com a Família</h3>
            <p className="text-sm text-slate-600 mb-6 flex-1">Roteiro completo para o professor de AEE conduzir a reunião com os responsáveis na elaboração do PEI — com perguntas-guia, campos de registro e orientações legais.</p>
            <div className="space-y-2 mb-6">
              <div className="flex items-center gap-2 text-xs text-slate-500"><CheckCircle2 size={12} className="text-gold" /> Formato .docx</div>
              <div className="flex items-center gap-2 text-xs text-slate-500"><CheckCircle2 size={12} className="text-gold" /> Editável</div>
              <div className="flex items-center gap-2 text-xs text-slate-500"><CheckCircle2 size={12} className="text-gold" /> Obrigatório — Decreto 12.773/2025</div>
            </div>
            <div className="flex items-center justify-between pt-6 border-t border-slate-100">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Valor: <span className="text-red-500 line-through">R$ 27,00</span></div>
              <div className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">GRÁTIS</div>
            </div>
          </div>
        </motion.div>

        {/* Bonus 03 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="bg-paper rounded-2xl overflow-hidden border border-slate-100 shadow-sm flex flex-col"
        >
          <div className="bg-ink relative overflow-hidden aspect-[16/10] flex items-center justify-center">
            <img 
              src="https://digitallfp.wordpress.com/wp-content/uploads/2026/02/bonus-3-2.png" 
              alt="Bônus 03 - Modelos de Relatório de AEE" 
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-4 left-4">
              <div className="text-[10px] font-mono text-gold-light/60 uppercase tracking-widest mb-1">BÔNUS 03</div>
            </div>
          </div>
          <div className="p-8 flex-1 flex flex-col">
            <h3 className="text-xl font-bold text-ink mb-4">Modelos de Relatório de AEE</h3>
            <p className="text-sm text-slate-600 mb-6 flex-1">4 modelos prontos de relatório bimestral do AEE — um para cada condição (TEA, TDAH, DI, DFM) — para registrar a evolução do estudante e justificar a continuidade dos serviços.</p>
            <div className="space-y-2 mb-6">
              <div className="flex items-center gap-2 text-xs text-slate-500"><CheckCircle2 size={12} className="text-gold" /> 4 modelos</div>
              <div className="flex items-center gap-2 text-xs text-slate-500"><CheckCircle2 size={12} className="text-gold" /> Formato .docx</div>
              <div className="flex items-center gap-2 text-xs text-slate-500"><CheckCircle2 size={12} className="text-gold" /> Por condição</div>
            </div>
            <div className="flex items-center justify-between pt-6 border-t border-slate-100">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Valor: <span className="text-red-500 line-through">R$ 37,00</span></div>
              <div className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">GRÁTIS</div>
            </div>
          </div>
        </motion.div>

        {/* Bonus 04 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="bg-paper rounded-2xl overflow-hidden border border-slate-100 shadow-sm flex flex-col"
        >
          <div className="bg-ink relative overflow-hidden aspect-[16/10] flex items-center justify-center">
            <img 
              src="https://digitallfp.wordpress.com/wp-content/uploads/2026/02/bonus-4-1.png" 
              alt="Bônus 04 - Glossário da Legislação" 
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-4 left-4">
              <div className="text-[10px] font-mono text-gold-light/60 uppercase tracking-widest mb-1">BÔNUS 04</div>
            </div>
          </div>
          <div className="p-8 flex-1 flex flex-col">
            <h3 className="text-xl font-bold text-ink mb-4">Glossário da Legislação Educacional</h3>
            <p className="text-sm text-slate-600 mb-6 flex-1">Dicionário prático com todos os termos do Decreto 12.773/2025, BNCC e LBI explicados em linguagem simples — para usar nas reuniões pedagógicas e com as famílias.</p>
            <div className="space-y-2 mb-6">
              <div className="flex items-center gap-2 text-xs text-slate-500"><CheckCircle2 size={12} className="text-gold" /> Formato .docx</div>
              <div className="flex items-center gap-2 text-xs text-slate-500"><CheckCircle2 size={12} className="text-gold" /> Decreto 12.773/2025</div>
              <div className="flex items-center gap-2 text-xs text-slate-500"><CheckCircle2 size={12} className="text-gold" /> BNCC · LBI</div>
            </div>
            <div className="flex items-center justify-between pt-6 border-t border-slate-100">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Valor: <span className="text-red-500 line-through">R$ 17,00</span></div>
              <div className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">GRÁTIS</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

const Testimonials = () => (
  <section className="py-20 px-6 bg-paper">
    <div className="max-w-5xl mx-auto">
      <div className="text-sm font-mono font-medium text-slate-500 uppercase tracking-widest mb-3">O que dizem os educadores</div>
      <h2 className="font-serif text-4xl md:text-5xl font-bold text-ink mb-12">Aprovado por quem<br /><span className="italic text-blue-mid">está na sala de aula</span></h2>
      
      <div className="grid md:grid-cols-3 gap-5">
        {[
          { name: 'Mariana Costa', role: 'Professora de AEE — Ensino Fundamental', text: 'Economizei semanas de trabalho. Os PEIs já vêm com os objetivos alinhados à BNCC e referenciados ao Decreto 12.773. Só precisei ajustar os dados do aluno e personalizar algumas estratégias.' },
          { name: 'Fernanda Rocha', role: 'Coordenadora Pedagógica — Rede Municipal', text: 'Como coordenadora, precisava de um material que já viesse na conformidade legal mais recente. Este material está atualizado com o Decreto 12.773/2025 — algo que a maioria dos outros materiais do mercado ainda não tem.' },
          { name: 'Ricardo Alves', role: 'Especialista em Educação Especial — UFRJ', text: 'O fato de ter PEIs específicos para cada condição E cada nível de ensino faz toda a diferença. O PEI para TEA no Ensino Médio é completamente diferente do da Educação Infantil — como deveria ser.' },
        ].map((testi, i) => (
          <div key={i} className="bg-white rounded-xl p-8 border border-slate-100 relative">
            <div className="font-serif text-6xl text-gold-light leading-none mb-4 opacity-50">"</div>
            <p className="text-sm italic text-slate-700 leading-relaxed mb-6">{testi.text}</p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-brand to-blue-mid flex items-center justify-center text-white font-bold text-sm">
                {testi.name[0]}
              </div>
              <div>
                <div className="text-sm font-bold text-ink">{testi.name}</div>
                <div className="text-[11px] text-slate-500">{testi.role}</div>
                <div className="flex text-gold mt-0.5"><Star size={10} fill="currentColor" /><Star size={10} fill="currentColor" /><Star size={10} fill="currentColor" /><Star size={10} fill="currentColor" /><Star size={10} fill="currentColor" /></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Pricing = () => (
  <section id="oferta" className="bg-ink text-white py-24 px-6 text-center">
    <div className="max-w-5xl mx-auto">
      <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-gold-light/80 mb-4">Acesso imediato</div>
      <h2 className="font-serif text-4xl md:text-6xl font-bold mb-16">Invista no futuro<br />dos seus alunos</h2>
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-xl mx-auto bg-white/5 border border-white/15 rounded-3xl p-10 md:p-14 relative overflow-hidden backdrop-blur-sm"
      >
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-gold via-gold-light to-gold" />
        
        <div className="text-lg text-white/35 line-through mb-2">De R$ 97,00</div>
        <div className="font-serif text-7xl md:text-8xl font-black text-gold-light leading-none mb-2">
          <sup className="text-3xl md:text-4xl align-super mr-1">R$</sup>29<span className="text-4xl md:text-5xl">,90</span>
        </div>
        <div className="text-sm text-white/50 mb-10">pagamento único — acesso imediato para download</div>
        
        <div className="text-left space-y-3 mb-10">
          {[
            '150 PEIs completos em formato .docx editável',
            'Alinhamento a todas as 10 Competências Gerais da BNCC',
            'Atualizado com Decreto 12.773/2025 — PNEEI',
            '4 condições × 4 níveis de ensino × múltiplos PEIs',
            'Índice completo e página de orientações de uso',
            'Metas bimestrais 2026 com foco pedagógico',
            'Campos de assinatura e participação familiar',
            'Base legal completa com 11 referências vigentes',
            '🎁 BÔNUS 01: Checklist de Acessibilidade Escolar',
            '🎁 BÔNUS 02: Guia de Reunião com a Família',
            '🎁 BÔNUS 03: Modelos de Relatório de AEE',
            '🎁 BÔNUS 04: Glossário da Legislação Educacional',
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 py-2.5 border-b border-white/5 last:border-0 text-sm text-white/85">
              <div className="w-5 h-5 rounded-full bg-gold/20 border border-gold flex items-center justify-center text-gold-light text-[10px] shrink-0">✓</div>
              {item}
            </div>
          ))}
        </div>
        
        <a 
          href="https://www.ggcheckout.com/checkout/v5/xi498KPqTw2NpUI0Apzh" 
          className="block w-full bg-gradient-to-r from-gold via-[#e8c060] to-gold text-ink font-bold text-xl py-5 rounded-xl shadow-[0_4px_30px_rgba(201,168,76,0.4)] hover:shadow-[0_8px_40px_rgba(201,168,76,0.6)] hover:-translate-y-1 transition-all"
        >
          QUERO MEU KIT DE PEIS PRONTOS AGORA
        </a>
        
        <div className="flex items-center justify-center gap-2 mt-6 text-xs text-white/45">
          <Lock size={12} />
          Compra segura · Acesso imediato · Formato Word editável
        </div>
      </motion.div>
    </div>
  </section>
);

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  
  const faqs = [
    { q: 'Os PEIs são realmente editáveis?', a: 'Sim. O arquivo está no formato .docx (Microsoft Word e compatíveis como LibreOffice e Google Docs). Você pode editar qualquer campo: adicionar o nome do aluno, ajustar objetivos, incluir novas estratégias ou adaptar o conteúdo conforme as necessidades específicas de cada estudante.' },
    { q: 'O material está atualizado com o Decreto 12.773/2025?', a: 'Sim. Este é um dos únicos materiais disponíveis no mercado que já incorpora o Decreto nº 12.773/2025 (publicado em dezembro de 2025), que aprimorou a Política Nacional de Educação Especial Inclusiva. Os PEIs incluem os novos requisitos sobre o profissional de apoio (Art. 14), a dispensa de laudo para o AEE, e o PEI como instrumento obrigatório.' },
    { q: 'Posso usar esses PEIs para qualquer rede de ensino?', a: 'Sim. Os PEIs foram desenvolvidos com base na legislação federal brasileira, aplicável a todas as redes — municipal, estadual e federal. A estrutura segue as diretrizes nacionais, mas o conteúdo é totalmente adaptável às normas específicas de cada rede e estado.' },
    { q: 'Como funciona o alinhamento à BNCC?', a: 'Cada PEI possui uma seção dedicada ao alinhamento à BNCC, com as Áreas do Conhecimento ou Campos de Experiência correspondentes ao nível de ensino e as Competências Gerais da BNCC (CG1 a CG10) priorizadas para aquela condição. Além disso, cada objetivo educacional indica explicitamente quais Competências Gerais está desenvolvendo.' },
    { q: 'O PEI substitui o laudo médico do aluno?', a: 'Não. O PEI é um instrumento pedagógico. O Decreto 12.773/2025 estabelece que o AEE e a elaboração do PEI não dependem de laudo médico — a avaliação é funcional e pedagógica. O material inclui campo específico para registrar se há ou não laudo disponível, conforme a nova normativa.' },
    { q: 'Recebo o arquivo imediatamente após a compra?', a: 'Sim. Após a confirmação do pagamento, você recebe o link de download imediatamente por e-mail. O arquivo .docx único com os 150 PEIs, o índice completo e as orientações de uso é entregue de forma digital.' },
  ];

  return (
    <section className="bg-cream py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-sm font-mono font-medium text-slate-500 uppercase tracking-widest mb-3">Dúvidas frequentes</div>
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-ink mb-12">Perguntas <span className="italic text-blue-mid">e respostas</span></h2>
        
        <div className="space-y-px bg-slate-200 border-y border-slate-200">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-cream">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full py-6 flex justify-between items-center text-left group"
              >
                <span className="text-base font-bold text-ink group-hover:text-blue-mid transition-colors">{faq.q}</span>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 ${openIndex === i ? 'bg-gold rotate-45' : 'bg-blue-brand'}`}>
                  <ChevronDown size={16} className="text-white" />
                </div>
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-6 text-sm text-slate-600 leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FinalCTA = () => (
  <section className="relative bg-gradient-to-br from-blue-brand to-[#0d2545] py-24 px-6 text-center text-white overflow-hidden">
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <div className="font-serif text-[400px] font-black text-white/[0.03] leading-none">150</div>
    </div>
    <div className="relative max-w-2xl mx-auto">
      <h2 className="font-serif text-4xl md:text-6xl font-bold mb-4">Pronto para transformar sua <span className="italic text-gold-light">prática inclusiva</span>?</h2>
      <p className="text-lg text-white/70 font-light mb-10">150 PEIs atualizados para 2026. Baixe agora e comece a usar hoje.</p>
      <a 
        href="https://www.ggcheckout.com/checkout/v5/xi498KPqTw2NpUI0Apzh" 
        className="inline-block w-full max-w-sm bg-gradient-to-r from-gold via-[#e8c060] to-gold text-ink font-bold text-xl py-5 rounded-xl shadow-[0_4px_30px_rgba(201,168,76,0.4)] hover:shadow-[0_8px_40px_rgba(201,168,76,0.6)] hover:-translate-y-1 transition-all"
      >
        📥 Quero os 150 PEIs agora
      </a>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-ink text-white/40 py-10 px-6 text-center text-xs">
    <div className="max-w-5xl mx-auto">
      <p>Material desenvolvido com base na legislação educacional brasileira vigente em 2026.</p>
      <p className="mt-2">Decreto nº 12.773/2025 · BNCC · LBI (Lei 13.146/2015) · LDBEN (Lei 9.394/1996)</p>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen font-sans">
      <div className="noise-overlay" />
      <TopBar />
      <Hero />
      <Stats />
      
      {/* CTA Strip 1 */}
      <div className="bg-ink py-7 px-6 flex justify-center border-y border-white/5">
        <div className="max-w-5xl w-full flex flex-col md:flex-row items-center justify-center gap-6 text-center">
          <p className="text-base text-white/90">150 PEIs prontos para usar — <strong className="text-white">acesso imediato após o pagamento</strong></p>
          <a href="#oferta" className="inline-flex items-center gap-2 bg-gradient-to-r from-gold to-[#e8c060] text-ink font-bold text-sm px-7 py-3.5 rounded-lg shadow-lg shadow-gold/20 hover:-translate-y-0.5 transition-transform">
            <Download size={16} />
            Quero agora
          </a>
        </div>
      </div>

      <Conditions />
      <InsideContent />
      <LegalStrip />

      {/* CTA Strip 2 */}
      <div className="bg-gradient-to-r from-gold to-[#d4a843] py-7 px-6 flex justify-center">
        <div className="max-w-5xl w-full flex flex-col md:flex-row items-center justify-center gap-6 text-center">
          <p className="text-base text-ink">Material 100% atualizado com o <strong className="text-ink">Decreto 12.773/2025</strong> — único no mercado</p>
          <a href="#oferta" className="inline-flex items-center gap-2 bg-ink text-white font-bold text-sm px-7 py-3.5 rounded-lg shadow-xl shadow-black/20 hover:-translate-y-0.5 transition-transform">
            <Download size={16} />
            Garantir meu acesso
          </a>
        </div>
      </div>

      <BNCC />
      <Levels />
      <Bonuses />
      <Testimonials />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  );
}
