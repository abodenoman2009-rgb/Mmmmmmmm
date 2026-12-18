import type { SfxCategory, SfxDefinition } from '../types/studio';
import { encodePcmWav } from './dspMath';

export const SFX_CATEGORIES: Array<{ id: SfxCategory; nameAr: string; nameEn: string }> = [
  { id: 'voice', nameAr: 'الصوت البشري', nameEn: 'Voice FX' },
  { id: 'music', nameAr: 'موسيقية', nameEn: 'Musical' },
  { id: 'bass', nameAr: 'Bass عميقة', nameEn: 'Deep Bass' },
  { id: 'echo_reverb', nameAr: 'Echo وReverb', nameEn: 'Echo & Reverb' },
  { id: 'studio_radio', nameAr: 'الاستوديو والإذاعة', nameEn: 'Studio & Radio' },
  { id: 'robot_ai', nameAr: 'روبوت وAI', nameEn: 'Robot & AI' },
  { id: 'cinematic', nameAr: 'سينمائية', nameEn: 'Cinematic' },
  { id: 'electronic', nameAr: 'إلكترونية ومستقبلية', nameEn: 'Electronic' },
  { id: 'sci_fi', nameAr: 'فضائية وخيالية', nameEn: 'Sci-Fi & Space' },
  { id: 'gaming', nameAr: 'الألعاب', nameEn: 'Gaming' },
  { id: 'radio_phone', nameAr: 'الراديو والهاتف', nameEn: 'Radio & Phone' },
  { id: 'spatial', nameAr: 'محيطي ومكاني', nameEn: 'Spatial 3D' },
  { id: 'horror', nameAr: 'رعب وتشويق', nameEn: 'Horror' },
  { id: 'transitions', nameAr: 'انتقالات', nameEn: 'Transitions' },
  { id: 'nature', nameAr: 'طبيعة ومطر', nameEn: 'Nature' },
  { id: 'notifications', nameAr: 'إشعارات', nameEn: 'Notifications' },
  { id: 'custom', nameAr: 'ملفاتك المستوردة', nameEn: 'Custom Imports' },
];

export const SFX_LIBRARY: SfxDefinition[] = [
  // 1. Voice Effects
  {
    id: 'sfx-voice-chuckle',
    category: 'voice',
    nameAr: 'ضحكة مرحة متقطعة',
    nameEn: 'Playful Chuckle Burst',
    descriptionAr: 'تتابع نغمي يحاكي ضحكة خفيفة حية للمونتاج.',
    descriptionEn: 'Formant-filtered playful chuckle burst.',
    iconName: 'Smile',
    duration: 1.8,
    synthType: 'laugh_chuckle',
  },
  {
    id: 'sfx-voice-crowd',
    category: 'voice',
    nameAr: 'ضحك وتفاعل جمهور',
    nameEn: 'Audience Laugh & Cheer',
    descriptionAr: 'تفاعل جماعي حي مع تصفيق خفيف للبودكاست والكوميديا.',
    descriptionEn: 'Studio audience laugh layer.',
    iconName: 'Users',
    duration: 2.2,
    synthType: 'laugh_crowd',
  },
  {
    id: 'sfx-voice-applause',
    category: 'voice',
    nameAr: 'تصفيق جمهور استوديو',
    nameEn: 'Studio Audience Applause',
    descriptionAr: 'تصفيق موزع بالستيريو لنهايات العروض والنجاحات.',
    descriptionEn: 'Wide stereo studio audience applause.',
    iconName: 'Sparkles',
    duration: 3.2,
    synthType: 'applause_crowd',
    featuredWeekly: true,
  },
  {
    id: 'sfx-voice-formant-whoa',
    category: 'voice',
    nameAr: 'همهمة تعجب فورمانت',
    nameEn: 'Formant Vocal Swoop',
    descriptionAr: 'تحول فورمانت صوتي سلس للتنبيه أو ردود الفعل.',
    descriptionEn: 'Expressive formant vowel glide for reactions.',
    iconName: 'Mic',
    duration: 1.2,
    synthType: 'voice_gasp_formant',
  },

  // 2. Professional Music Effects
  {
    id: 'sfx-mus-lofi',
    category: 'music',
    nameAr: 'كورد Lo-Fi دافئ',
    nameEn: 'Warm Lo-Fi Jazz Chord',
    descriptionAr: 'تناغم موسيقي ناعم بإحساس أزرار الاستوديو الدافئة.',
    descriptionEn: 'Rich seventh chord pad with analog warmth.',
    iconName: 'Music',
    duration: 3.2,
    synthType: 'music_lofi_chord',
    featuredWeekly: true,
  },
  {
    id: 'sfx-mus-arp',
    category: 'music',
    nameAr: 'أربيجيو سينث احترافي',
    nameEn: 'Pro Synth Arpeggio',
    descriptionAr: 'تسلسل نغمي متصاعد مثالي لمقدمات الفيديوهات.',
    descriptionEn: 'Crisp rhythmic synthesizer arpeggio intro.',
    iconName: 'Sliders',
    duration: 2.6,
    synthType: 'music_arp_synth',
  },
  {
    id: 'sfx-mus-success',
    category: 'music',
    nameAr: 'تآلف نجاح موسيقي',
    nameEn: 'Uplifting Success Chord',
    descriptionAr: 'تآلف ماجور صاعد لإبراز اللحظات الإيجابية.',
    descriptionEn: 'Bright ascending major chord flourish.',
    iconName: 'TrendingUp',
    duration: 1.4,
    synthType: 'success',
  },

  // 3. Deep & Heavy Bass
  {
    id: 'sfx-bass-808',
    category: 'bass',
    nameAr: 'ضربة 808 Sub عميقة',
    nameEn: 'Deep 808 Sub Drop',
    descriptionAr: 'نبضة Sub-Bass ثقيلة بهبوط ترددي مضبوط بدون تشويه.',
    descriptionEn: 'Punchy 808 sub drop hitting 34Hz cleanly.',
    iconName: 'Speaker',
    duration: 2.0,
    synthType: 'sub_drop_808',
    featuredWeekly: true,
  },
  {
    id: 'sfx-bass-wobble',
    category: 'bass',
    nameAr: 'تموج Bass إلكتروني',
    nameEn: 'Heavy Wobble Bass',
    descriptionAr: 'باس متموج بفلتر LFO ديناميكي لمشاهد الأكشن.',
    descriptionEn: 'LFO-modulated low-pass sub bass growl.',
    iconName: 'Activity',
    duration: 2.2,
    synthType: 'bass_wobble',
  },
  {
    id: 'sfx-bass-thud',
    category: 'bass',
    nameAr: 'صدمة Bass درامية',
    nameEn: 'Dramatic Bass Thud',
    descriptionAr: 'ضربة جهير سريعة لشد الانتباه في الفيديوهات القصيرة.',
    descriptionEn: 'Tight dramatic low-end thud hit.',
    iconName: 'Disc',
    duration: 1.4,
    synthType: 'vine_thud',
  },

  // 4. Echo & Reverb
  {
    id: 'sfx-er-clap',
    category: 'echo_reverb',
    nameAr: 'تصفيقة صدى قاعة ضخمة',
    nameEn: 'Cathedral Echo Clap',
    descriptionAr: 'ضربة حادة بذيل صدى ممتد في مسرح واسع.',
    descriptionEn: 'Crisp clap tailing into multi-tap hall reflections.',
    iconName: 'Waves',
    duration: 2.6,
    synthType: 'echo_clap_hall',
  },
  {
    id: 'sfx-er-single-clap',
    category: 'echo_reverb',
    nameAr: 'تصفيقة استوديو سريعة',
    nameEn: 'Tight Studio Clap',
    descriptionAr: 'تصفيقة متماسكة مع انعكاس غرفة تسجيل.',
    descriptionEn: 'Clean studio clap snap with short room tail.',
    iconName: 'Sparkle',
    duration: 0.9,
    synthType: 'single_clap',
  },

  // 5. Studio & Broadcast
  {
    id: 'sfx-st-ident',
    category: 'studio_radio',
    nameAr: 'شارة دخول بودكاست وإذاعة',
    nameEn: 'Broadcast Intro Stinger',
    descriptionAr: 'نغمة استوديو نظيفة لافتتاحية البرامج والأخبار.',
    descriptionEn: 'Polished two-tone broadcast ident chime.',
    iconName: 'Radio',
    duration: 1.8,
    synthType: 'studio_broadcast_ident',
    featuredWeekly: true,
  },
  {
    id: 'sfx-st-shutter',
    category: 'studio_radio',
    nameAr: 'غالق كاميرا استوديو',
    nameEn: 'Pro Camera Shutter',
    descriptionAr: 'نقرة غالق ميكانيكية حادة للقطات الفوتوغرافية.',
    descriptionEn: 'Mechanical DSLR shutter snap.',
    iconName: 'Camera',
    duration: 0.5,
    synthType: 'shutter',
  },

  // 6. Robot & AI
  {
    id: 'sfx-ai-boot',
    category: 'robot_ai',
    nameAr: 'تفعيل نظام ذكاء اصطناعي',
    nameEn: 'AI Neural Boot Sequence',
    descriptionAr: 'تسلسل نغمات رقمية نظيفة يعلن تفعيل المساعد الذكي.',
    descriptionEn: 'Clean futuristic neural interface startup tone.',
    iconName: 'Cpu',
    duration: 1.5,
    synthType: 'ai_neural_ping',
    featuredWeekly: true,
  },
  {
    id: 'sfx-ai-robot-seq',
    category: 'robot_ai',
    nameAr: 'إشارة روبوت ميكانيكية',
    nameEn: 'Robot Servo Chime',
    descriptionAr: 'تضمين حلقي متدرج يحاكي حركة وتشغيل الروبوت.',
    descriptionEn: 'Ring-modulated robotic servo activation.',
    iconName: 'Bot',
    duration: 1.4,
    synthType: 'robot_boot_seq',
  },

  // 7. Cinematic
  {
    id: 'sfx-cin-boom',
    category: 'cinematic',
    nameAr: 'انفجار سينمائي عميق',
    nameEn: 'Cinematic Sub Boom',
    descriptionAr: 'تأثير هوليودي ضخم للمشاهد الملحمية والانتقالات.',
    descriptionEn: 'Massive trailer sub impact with low rumble.',
    iconName: 'Clapperboard',
    duration: 2.6,
    synthType: 'sub_boom',
    featuredWeekly: true,
  },
  {
    id: 'sfx-cin-riser',
    category: 'cinematic',
    nameAr: 'تصاعد درامي مشوق',
    nameEn: 'Dramatic Tension Riser',
    descriptionAr: 'ارتفاع تدريجي في التردد لبناء الحماس قبل اللحظة الحاسمة.',
    descriptionEn: 'Sweeping sawtooth & filter riser build-up.',
    iconName: 'TrendingUp',
    duration: 3.0,
    synthType: 'riser',
  },
  {
    id: 'sfx-cin-braam',
    category: 'cinematic',
    nameAr: 'نحاسيات سينمائية Braam',
    nameEn: 'Epic Brass Braam',
    descriptionAr: 'نفخة نحاسية عميقة منخفضة التردد لتريلرات الأفلام.',
    descriptionEn: 'Heavy low-brass trailer braam horn.',
    iconName: 'Megaphone',
    duration: 2.8,
    synthType: 'braam',
  },

  // 8. Electronic & Futuristic
  {
    id: 'sfx-el-laser',
    category: 'electronic',
    nameAr: 'ليزر إلكتروني خاطف',
    nameEn: 'Futuristic Laser Zap',
    descriptionAr: 'نبضة FM سريعة لمؤثرات التقنية والموشن جرافيك.',
    descriptionEn: 'Sharp frequency-swept electronic laser.',
    iconName: 'Zap',
    duration: 0.75,
    synthType: 'elec_laser_zap',
  },
  {
    id: 'sfx-el-cyber',
    category: 'electronic',
    nameAr: 'موجة سايبر مستقبلية',
    nameEn: 'Cyber Pulse Sweep',
    descriptionAr: 'انزلاق إلكتروني لامع مناسب لشعارات التقنية.',
    descriptionEn: 'High-tech harmonic pulse sweep.',
    iconName: 'Sparkles',
    duration: 1.6,
    synthType: 'elec_cyber_sweep',
  },

  // 9. Space & Sci-Fi
  {
    id: 'sfx-sf-warp',
    category: 'sci_fi',
    nameAr: 'قفزة فضائية Warp Drive',
    nameEn: 'Space Warp Jump',
    descriptionAr: 'تسارع فضائي عميق ينتهي بانفجار ضغطي ناعم.',
    descriptionEn: 'Hyperdrive acceleration & spatial shimmer.',
    iconName: 'Orbit',
    duration: 2.4,
    synthType: 'scifi_warp_drive',
    featuredWeekly: true,
  },
  {
    id: 'sfx-sf-portal',
    category: 'sci_fi',
    nameAr: 'بوابة زمنية خيالية',
    nameEn: 'Quantum Portal Hum',
    descriptionAr: 'طنين ترددي متموج بالستيريو لمشاهد الخيال العلمي.',
    descriptionEn: 'Stereo-phased sci-fi portal resonance.',
    iconName: 'Compass',
    duration: 2.8,
    synthType: 'scifi_portal',
  },

  // 10. Gaming
  {
    id: 'sfx-gm-coin',
    category: 'gaming',
    nameAr: 'عملة نقاط 8-Bit',
    nameEn: 'Retro Coin Pickup',
    descriptionAr: 'رنة جمع النقاط الكلاسيكية الواضحة لمونتاج الألعاب.',
    descriptionEn: 'Classic crisp dual-tone arcade coin chime.',
    iconName: 'Gamepad2',
    duration: 0.65,
    synthType: 'game_coin_8bit',
  },
  {
    id: 'sfx-gm-powerup',
    category: 'gaming',
    nameAr: 'ترقية مستوى Power-Up',
    nameEn: 'Arcade Power-Up',
    descriptionAr: 'صعود سريع بالدرجات الموسيقية عند الفوز أو الترقية.',
    descriptionEn: 'Ascending retro chiptune power-up sweep.',
    iconName: 'Trophy',
    duration: 1.2,
    synthType: 'game_powerup',
  },

  // 11. Radio & Telephone
  {
    id: 'sfx-rp-squelch',
    category: 'radio_phone',
    nameAr: 'تشويش لاسلكي وراديو',
    nameEn: 'Radio Static Squelch',
    descriptionAr: 'انقطاع اتصال لاسلكي واقعي بين الكلمات.',
    descriptionEn: 'Walkie-talkie transmission squelch burst.',
    iconName: 'RadioTower',
    duration: 0.9,
    synthType: 'radio_static_squelch',
  },
  {
    id: 'sfx-rp-dial',
    category: 'radio_phone',
    nameAr: 'رنين ونغمة هاتف',
    nameEn: 'Classic Phone Tone',
    descriptionAr: 'نغمة اتصال هاتفي مزدوجة التردد DTMF.',
    descriptionEn: 'Authentic telephone ring & dual-tone pulse.',
    iconName: 'Phone',
    duration: 1.6,
    synthType: 'phone_dial_tone',
  },

  // 12. Spatial & Surround
  {
    id: 'sfx-sp-orbit',
    category: 'spatial',
    nameAr: 'مرور محيطي 360° Whoosh',
    nameEn: '360° Spatial Orbit Whoosh',
    descriptionAr: 'حركة هواء سريعة تدور من اليسار إلى اليمين عبر الستيريو.',
    descriptionEn: 'Left-to-right stereo panning spatial whoosh.',
    iconName: 'Headphones',
    duration: 1.7,
    synthType: 'spatial_orbit_whoosh',
    featuredWeekly: true,
  },
  {
    id: 'sfx-sp-bell',
    category: 'spatial',
    nameAr: 'جرس مكاني واسع',
    nameEn: 'Binaural Spatial Bell',
    descriptionAr: 'نغمة متألقة موزعة بعمق على جانبي السماعة.',
    descriptionEn: 'Wide-panned stereo crystalline shimmer bell.',
    iconName: 'Bell',
    duration: 2.2,
    synthType: 'spatial_binaural_bell',
  },

  // 13. Horror & Suspense
  {
    id: 'sfx-hor-drone',
    category: 'horror',
    nameAr: 'طنين رعب مظلم',
    nameEn: 'Dark Eerie Drone',
    descriptionAr: 'خلفية توتر مظلمة لمشاهد الغموض والرعب.',
    descriptionEn: 'Low dissonant dark suspense drone.',
    iconName: 'Ghost',
    duration: 3.5,
    synthType: 'horror_drone',
  },
  {
    id: 'sfx-hor-heart',
    category: 'horror',
    nameAr: 'نبض قلب متسارع',
    nameEn: 'Suspense Heartbeat',
    descriptionAr: 'ضربات قلب متقاربة تزيد التوتر الدرامي.',
    descriptionEn: 'Deep thumping heartbeat sequence.',
    iconName: 'HeartPulse',
    duration: 2.5,
    synthType: 'heartbeat',
  },
  {
    id: 'sfx-hor-sting',
    category: 'horror',
    nameAr: 'لسعة تشويق مفاجئة',
    nameEn: 'Tension Sting',
    descriptionAr: 'نغمة مفاجئة حادة للحظات الصدمة.',
    descriptionEn: 'Sharp dissonant horror reveal sting.',
    iconName: 'AlertTriangle',
    duration: 1.8,
    synthType: 'horror_sting',
  },

  // 14. Transitions
  {
    id: 'sfx-trn-whoosh',
    category: 'transitions',
    nameAr: 'هواء انتقال سريع',
    nameEn: 'Fast Whoosh',
    descriptionAr: 'عبور هوائي ناعم للانتقال بين اللقطات.',
    descriptionEn: 'Clean filtered transition whoosh.',
    iconName: 'Wind',
    duration: 1.1,
    synthType: 'whoosh',
  },
  {
    id: 'sfx-trn-tape',
    category: 'transitions',
    nameAr: 'توقف شريط كاسيت',
    nameEn: 'Tape Stop',
    descriptionAr: 'هبوط سرعة صوت الشريط حتى التوقف.',
    descriptionEn: 'Classic vinyl / cassette spin-down stop.',
    iconName: 'Disc',
    duration: 1.0,
    synthType: 'tape_stop',
  },
  {
    id: 'sfx-trn-glitch',
    category: 'transitions',
    nameAr: 'انتقال رقمي خاطف',
    nameEn: 'Digital Glitch Swipe',
    descriptionAr: 'تقطع رقمي حاد لانتقالات المونتاج السريع.',
    descriptionEn: 'Stuttered digital glitch transition.',
    iconName: 'Zap',
    duration: 0.7,
    synthType: 'glitch',
  },

  // 15. Nature & Rain
  {
    id: 'sfx-nat-ocean',
    category: 'nature',
    nameAr: 'أمواج البحر الهادئة',
    nameEn: 'Ocean Surf Waves',
    descriptionAr: 'صوت موج متصاعد وهادئ للاسترخاء والخلفيات.',
    descriptionEn: 'Gentle rolling ocean surf ambience.',
    iconName: 'Waves',
    duration: 4.0,
    synthType: 'ocean',
  },
  {
    id: 'sfx-nat-birds',
    category: 'nature',
    nameAr: 'زقزقة عصافير الصباح',
    nameEn: 'Morning Bird Chirps',
    descriptionAr: 'تغريد طبيعي نقي لخلفيات الفيديوهات الصباحية.',
    descriptionEn: 'Melodic morning songbird chirps.',
    iconName: 'Feather',
    duration: 3.0,
    synthType: 'birds',
  },
  {
    id: 'sfx-nat-rain',
    category: 'nature',
    nameAr: 'مطر غزير متواصل',
    nameEn: 'Steady Rainfall',
    descriptionAr: 'هطول مطر مستقر خالٍ من الضجيج الحاد.',
    descriptionEn: 'Balanced filtered rainfall soundscape.',
    iconName: 'CloudRain',
    duration: 4.0,
    synthType: 'rain',
  },
  {
    id: 'sfx-nat-wind',
    category: 'nature',
    nameAr: 'عصف رياح باردة',
    nameEn: 'Howling Wind Gust',
    descriptionAr: 'صفير رياح متموجة للمشاهد الخارجية والشتوية.',
    descriptionEn: 'Resonant gusting winter wind.',
    iconName: 'Wind',
    duration: 3.5,
    synthType: 'wind',
  },

  // 16. Notifications
  {
    id: 'sfx-not-chime',
    category: 'notifications',
    nameAr: 'رنين إشعار بلوري',
    nameEn: 'Crystal Chime Alert',
    descriptionAr: 'تنبيه نقي ولامع لإظهار النصوص والإشعارات.',
    descriptionEn: 'Pure glassy UI notification chime.',
    iconName: 'Bell',
    duration: 1.1,
    synthType: 'chime',
  },
  {
    id: 'sfx-not-pop',
    category: 'notifications',
    nameAr: 'فقاعة رسالة لطيفة',
    nameEn: 'Soft Pop Ping',
    descriptionAr: 'نقرة بوب خفيفة لظهور الرسائل على الشاشة.',
    descriptionEn: 'Crisp bubble pop alert.',
    iconName: 'MessageCircle',
    duration: 0.45,
    synthType: 'pop',
  },
  {
    id: 'sfx-not-ding',
    category: 'notifications',
    nameAr: 'دينغ فكرة لامعة',
    nameEn: 'Idea Spark Ding',
    descriptionAr: 'رنة واضحة لإبراز الأفكار والنصائح السريعة.',
    descriptionEn: 'Bright single bell highlight ding.',
    iconName: 'Lightbulb',
    duration: 1.0,
    synthType: 'ding',
  },
];

const sfxBlobCache = new Map<string, Blob>();

/**
 * Generates royalty-free 48kHz 24-bit studio stereo WAV audio blobs using OfflineAudioContext.
 * If the item is a user-imported custom audio file, returns its local Blob directly.
 */
export async function synthesizeSfxBlob(sfx: SfxDefinition): Promise<Blob> {
  if (sfx.customBlob) return sfx.customBlob;

  const cached = sfxBlobCache.get(sfx.id);
  if (cached) return cached;

  const sampleRate = 48000;
  const frames = Math.ceil(sfx.duration * sampleRate);
  const ctx = new OfflineAudioContext(2, frames, sampleRate);

  const masterComp = ctx.createDynamicsCompressor();
  masterComp.threshold.value = -2;
  masterComp.ratio.value = 16;
  masterComp.attack.value = 0.002;
  masterComp.release.value = 0.08;
  masterComp.connect(ctx.destination);
  const out = masterComp;

  const createNoiseBuffer = (dur: number) => {
    const len = Math.max(128, Math.floor(dur * sampleRate));
    const buf = ctx.createBuffer(2, len, sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.950 * b2 + white * 0.048;
        data[i] = (b0 + b1 + b2 + white * 0.18) * 0.5;
      }
    }
    return buf;
  };

  const t0 = 0;
  const dur = sfx.duration;

  switch (sfx.synthType) {
    case 'sub_drop_808': {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(115, t0);
      osc.frequency.exponentialRampToValueAtTime(34, t0 + 0.45);
      osc.frequency.linearRampToValueAtTime(28, t0 + dur);
      const shaper = ctx.createWaveShaper();
      const curve = new Float32Array(256);
      for (let i = 0; i < 256; i++) {
        const x = (i * 2) / 256 - 1;
        curve[i] = Math.tanh(x * 1.8);
      }
      shaper.curve = curve;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.95, t0);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
      osc.connect(shaper);
      shaper.connect(g);
      g.connect(out);
      osc.start(t0);
      osc.stop(t0 + dur);
      break;
    }

    case 'bass_wobble': {
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(55, t0);
      const lpf = ctx.createBiquadFilter();
      lpf.type = 'lowpass';
      lpf.Q.value = 5.5;
      lpf.frequency.value = 320;
      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(3.2, t0);
      lfo.frequency.linearRampToValueAtTime(7.5, t0 + dur);
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 260;
      lfo.connect(lfoGain);
      lfoGain.connect(lpf.frequency);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.02, t0);
      g.gain.linearRampToValueAtTime(0.75, t0 + 0.12);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
      osc.connect(lpf);
      lpf.connect(g);
      g.connect(out);
      osc.start(t0);
      lfo.start(t0);
      osc.stop(t0 + dur);
      lfo.stop(t0 + dur);
      break;
    }

    case 'music_lofi_chord': {
      [220, 261.63, 329.63, 392.0, 493.88].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        osc.type = i % 2 === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, t0);
        const pan = ctx.createStereoPanner();
        pan.pan.value = (i - 2) * 0.25;
        const lpf = ctx.createBiquadFilter();
        lpf.type = 'lowpass';
        lpf.frequency.value = 1800;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.001, t0 + i * 0.04);
        g.gain.linearRampToValueAtTime(0.22, t0 + 0.25 + i * 0.04);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
        osc.connect(lpf);
        lpf.connect(g);
        g.connect(pan);
        pan.connect(out);
        osc.start(t0 + i * 0.04);
        osc.stop(t0 + dur);
      });
      break;
    }

    case 'music_arp_synth': {
      const notes = [261.63, 329.63, 392.0, 523.25, 659.25, 523.25, 783.99, 1046.5];
      notes.forEach((f, idx) => {
        const st = idx * 0.26;
        if (st >= dur) return;
        const osc = ctx.createOscillator();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(f, st);
        const lpf = ctx.createBiquadFilter();
        lpf.type = 'lowpass';
        lpf.frequency.setValueAtTime(2800, st);
        lpf.frequency.exponentialRampToValueAtTime(600, st + 0.24);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.35, st);
        g.gain.exponentialRampToValueAtTime(0.001, st + 0.35);
        osc.connect(lpf);
        lpf.connect(g);
        g.connect(out);
        osc.start(st);
        osc.stop(st + 0.38);
      });
      break;
    }

    case 'voice_gasp_formant': {
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(210, t0);
      osc.frequency.exponentialRampToValueAtTime(340, t0 + 0.35);
      osc.frequency.exponentialRampToValueAtTime(190, t0 + dur);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.Q.value = 4.2;
      bp.frequency.setValueAtTime(650, t0);
      bp.frequency.linearRampToValueAtTime(1450, t0 + 0.45);
      bp.frequency.linearRampToValueAtTime(750, t0 + dur);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.01, t0);
      g.gain.linearRampToValueAtTime(0.55, t0 + 0.14);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
      osc.connect(bp);
      bp.connect(g);
      g.connect(out);
      osc.start(t0);
      osc.stop(t0 + dur);
      break;
    }

    case 'echo_clap_hall': {
      [0, 0.24, 0.52, 0.84].forEach((st, idx) => {
        const nSrc = ctx.createBufferSource();
        nSrc.buffer = createNoiseBuffer(0.22);
        const bpf = ctx.createBiquadFilter();
        bpf.type = 'bandpass';
        bpf.frequency.value = 1550 - idx * 180;
        const pan = ctx.createStereoPanner();
        pan.pan.value = idx % 2 === 0 ? -0.45 : 0.45;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.75 * Math.pow(0.52, idx), st);
        g.gain.exponentialRampToValueAtTime(0.001, st + 0.22);
        nSrc.connect(bpf);
        bpf.connect(g);
        g.connect(pan);
        pan.connect(out);
        nSrc.start(st);
      });
      break;
    }

    case 'studio_broadcast_ident': {
      [587.33, 880, 1174.66].forEach((f, i) => {
        const st = i * 0.14;
        const osc = ctx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, st);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.42, st);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
        osc.connect(g);
        g.connect(out);
        osc.start(st);
        osc.stop(t0 + dur);
      });
      break;
    }

    case 'ai_neural_ping': {
      [660, 990, 1320, 1980].forEach((f, i) => {
        const st = i * 0.11;
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, st);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.32, st);
        g.gain.exponentialRampToValueAtTime(0.001, st + 0.55);
        osc.connect(g);
        g.connect(out);
        osc.start(st);
        osc.stop(st + 0.6);
      });
      break;
    }

    case 'robot_boot_seq': {
      [180, 240, 320, 260, 440].forEach((f, i) => {
        const st = i * 0.2;
        const osc = ctx.createOscillator();
        osc.type = 'square';
        osc.frequency.setValueAtTime(f, st);
        const bpf = ctx.createBiquadFilter();
        bpf.type = 'bandpass';
        bpf.frequency.value = 1100;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.28, st);
        g.gain.exponentialRampToValueAtTime(0.001, st + 0.18);
        osc.connect(bpf);
        bpf.connect(g);
        g.connect(out);
        osc.start(st);
        osc.stop(st + 0.19);
      });
      break;
    }

    case 'elec_laser_zap': {
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(1900, t0);
      osc.frequency.exponentialRampToValueAtTime(120, t0 + dur * 0.85);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.65, t0);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
      osc.connect(g);
      g.connect(out);
      osc.start(t0);
      osc.stop(t0 + dur);
      break;
    }

    case 'elec_cyber_sweep': {
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      osc1.type = 'sawtooth';
      osc2.type = 'triangle';
      osc1.frequency.setValueAtTime(140, t0);
      osc1.frequency.exponentialRampToValueAtTime(980, t0 + dur * 0.7);
      osc2.frequency.setValueAtTime(280, t0);
      osc2.frequency.exponentialRampToValueAtTime(1960, t0 + dur * 0.7);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.02, t0);
      g.gain.linearRampToValueAtTime(0.45, t0 + 0.45);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
      osc1.connect(g);
      osc2.connect(g);
      g.connect(out);
      osc1.start(t0);
      osc2.start(t0);
      osc1.stop(t0 + dur);
      osc2.stop(t0 + dur);
      break;
    }

    case 'scifi_warp_drive': {
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(75, t0);
      osc.frequency.exponentialRampToValueAtTime(1400, t0 + dur * 0.65);
      osc.frequency.exponentialRampToValueAtTime(42, t0 + dur);
      const bpf = ctx.createBiquadFilter();
      bpf.type = 'lowpass';
      bpf.frequency.setValueAtTime(300, t0);
      bpf.frequency.exponentialRampToValueAtTime(4800, t0 + dur * 0.65);
      bpf.frequency.exponentialRampToValueAtTime(180, t0 + dur);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.05, t0);
      g.gain.linearRampToValueAtTime(0.75, t0 + dur * 0.62);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
      osc.connect(bpf);
      bpf.connect(g);
      g.connect(out);
      osc.start(t0);
      osc.stop(t0 + dur);
      break;
    }

    case 'scifi_portal': {
      [110, 111.5, 220.4, 331].forEach((f, i) => {
        const osc = ctx.createOscillator();
        osc.type = i % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(f, t0);
        const pan = ctx.createStereoPanner();
        pan.pan.setValueAtTime(i % 2 === 0 ? -0.7 : 0.7, t0);
        pan.pan.linearRampToValueAtTime(i % 2 === 0 ? 0.7 : -0.7, t0 + dur);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.01, t0);
        g.gain.linearRampToValueAtTime(0.24, t0 + 0.5);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
        osc.connect(g);
        g.connect(pan);
        pan.connect(out);
        osc.start(t0);
        osc.stop(t0 + dur);
      });
      break;
    }

    case 'game_coin_8bit': {
      [987.77, 1318.51].forEach((f, i) => {
        const st = i * 0.085;
        const osc = ctx.createOscillator();
        osc.type = 'square';
        osc.frequency.setValueAtTime(f, st);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.32, st);
        g.gain.exponentialRampToValueAtTime(0.001, st + (i === 0 ? 0.08 : 0.45));
        osc.connect(g);
        g.connect(out);
        osc.start(st);
        osc.stop(st + 0.5);
      });
      break;
    }

    case 'game_powerup': {
      [330, 440, 554.37, 659.25, 880, 1108.73].forEach((f, i) => {
        const st = i * 0.11;
        const osc = ctx.createOscillator();
        osc.type = 'square';
        osc.frequency.setValueAtTime(f, st);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.25, st);
        g.gain.exponentialRampToValueAtTime(0.001, st + 0.25);
        osc.connect(g);
        g.connect(out);
        osc.start(st);
        osc.stop(st + 0.28);
      });
      break;
    }

    case 'radio_static_squelch': {
      const nSrc = ctx.createBufferSource();
      nSrc.buffer = createNoiseBuffer(dur);
      const bpf = ctx.createBiquadFilter();
      bpf.type = 'bandpass';
      bpf.frequency.value = 1900;
      bpf.Q.value = 2.8;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.65, t0);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
      nSrc.connect(bpf);
      bpf.connect(g);
      g.connect(out);
      nSrc.start(t0);
      break;
    }

    case 'phone_dial_tone': {
      [0, 0.55].forEach((st) => {
        [697, 1209].forEach((f) => {
          const osc = ctx.createOscillator();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(f, st);
          const g = ctx.createGain();
          g.gain.setValueAtTime(0.32, st);
          g.gain.exponentialRampToValueAtTime(0.001, st + 0.38);
          osc.connect(g);
          g.connect(out);
          osc.start(st);
          osc.stop(st + 0.4);
        });
      });
      break;
    }

    case 'spatial_orbit_whoosh': {
      const nSrc = ctx.createBufferSource();
      nSrc.buffer = createNoiseBuffer(dur);
      const bpf = ctx.createBiquadFilter();
      bpf.type = 'bandpass';
      bpf.Q.value = 1.8;
      bpf.frequency.setValueAtTime(220, t0);
      bpf.frequency.exponentialRampToValueAtTime(2800, t0 + dur * 0.5);
      bpf.frequency.exponentialRampToValueAtTime(220, t0 + dur);
      const pan = ctx.createStereoPanner();
      pan.pan.setValueAtTime(-0.95, t0);
      pan.pan.linearRampToValueAtTime(0.95, t0 + dur);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.02, t0);
      g.gain.linearRampToValueAtTime(0.85, t0 + dur * 0.5);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
      nSrc.connect(bpf);
      bpf.connect(g);
      g.connect(pan);
      pan.connect(out);
      nSrc.start(t0);
      break;
    }

    case 'spatial_binaural_bell': {
      [783.99, 1174.66, 1567.98].forEach((f, i) => {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, t0);
        const pan = ctx.createStereoPanner();
        pan.pan.value = i === 0 ? -0.75 : i === 1 ? 0.75 : 0;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.35, t0);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
        osc.connect(g);
        g.connect(pan);
        pan.connect(out);
        osc.start(t0);
        osc.stop(t0 + dur);
      });
      break;
    }

    case 'sub_boom':
    case 'vine_thud': {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(sfx.synthType === 'vine_thud' ? 160 : 125, t0);
      osc.frequency.exponentialRampToValueAtTime(32, t0 + dur * 0.8);
      g.gain.setValueAtTime(0.95, t0);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
      osc.connect(g);
      g.connect(out);
      osc.start(t0);
      osc.stop(t0 + dur);

      const nSrc = ctx.createBufferSource();
      nSrc.buffer = createNoiseBuffer(0.35);
      const lpf = ctx.createBiquadFilter();
      lpf.type = 'lowpass';
      lpf.frequency.value = 450;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.55, t0);
      ng.gain.exponentialRampToValueAtTime(0.001, t0 + 0.35);
      nSrc.connect(lpf);
      lpf.connect(ng);
      ng.connect(out);
      nSrc.start(t0);
      break;
    }

    case 'riser': {
      const osc = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sawtooth';
      osc2.type = 'triangle';
      osc.frequency.setValueAtTime(90, t0);
      osc.frequency.exponentialRampToValueAtTime(1100, t0 + dur);
      osc2.frequency.setValueAtTime(135, t0);
      osc2.frequency.exponentialRampToValueAtTime(1650, t0 + dur);
      const lpf = ctx.createBiquadFilter();
      lpf.type = 'lowpass';
      lpf.frequency.setValueAtTime(280, t0);
      lpf.frequency.exponentialRampToValueAtTime(6500, t0 + dur);
      g.gain.setValueAtTime(0.02, t0);
      g.gain.exponentialRampToValueAtTime(0.75, t0 + dur * 0.92);
      g.gain.linearRampToValueAtTime(0.001, t0 + dur);
      osc.connect(lpf);
      osc2.connect(lpf);
      lpf.connect(g);
      g.connect(out);
      osc.start(t0);
      osc2.start(t0);
      osc.stop(t0 + dur);
      osc2.stop(t0 + dur);
      break;
    }

    case 'braam': {
      [55, 55.4, 82.5, 110].forEach((freq) => {
        const osc = ctx.createOscillator();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, t0);
        const lpf = ctx.createBiquadFilter();
        lpf.type = 'lowpass';
        lpf.frequency.setValueAtTime(1600, t0);
        lpf.frequency.exponentialRampToValueAtTime(260, t0 + dur);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.01, t0);
        g.gain.linearRampToValueAtTime(0.25, t0 + 0.14);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
        osc.connect(lpf);
        lpf.connect(g);
        g.connect(out);
        osc.start(t0);
        osc.stop(t0 + dur);
      });
      break;
    }

    case 'horror_drone': {
      [62, 65.5, 93].forEach((f, idx) => {
        const osc = ctx.createOscillator();
        osc.type = idx === 1 ? 'sawtooth' : 'sine';
        osc.frequency.setValueAtTime(f, t0);
        osc.frequency.linearRampToValueAtTime(f * 0.96, t0 + dur);
        const lpf = ctx.createBiquadFilter();
        lpf.type = 'lowpass';
        lpf.frequency.value = 340;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.01, t0);
        g.gain.linearRampToValueAtTime(0.32, t0 + 0.7);
        g.gain.linearRampToValueAtTime(0.001, t0 + dur);
        osc.connect(lpf);
        lpf.connect(g);
        g.connect(out);
        osc.start(t0);
        osc.stop(t0 + dur);
      });
      break;
    }

    case 'heartbeat': {
      [0.05, 0.28, 0.85, 1.08, 1.65, 1.88].forEach((beatT, idx) => {
        if (beatT >= dur) return;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(idx % 2 === 0 ? 78 : 64, beatT);
        osc.frequency.exponentialRampToValueAtTime(34, beatT + 0.16);
        g.gain.setValueAtTime(0.85, beatT);
        g.gain.exponentialRampToValueAtTime(0.001, beatT + 0.2);
        osc.connect(g);
        g.connect(out);
        osc.start(beatT);
        osc.stop(beatT + 0.21);
      });
      break;
    }

    case 'horror_sting': {
      [440, 466.16, 880, 932].forEach((f) => {
        const osc = ctx.createOscillator();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(f, t0);
        const bpf = ctx.createBiquadFilter();
        bpf.type = 'bandpass';
        bpf.frequency.value = 1200;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.28, t0);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
        osc.connect(bpf);
        bpf.connect(g);
        g.connect(out);
        osc.start(t0);
        osc.stop(t0 + dur);
      });
      break;
    }

    case 'whoosh':
    case 'wind': {
      const nSrc = ctx.createBufferSource();
      nSrc.buffer = createNoiseBuffer(dur);
      const bpf = ctx.createBiquadFilter();
      bpf.type = 'bandpass';
      bpf.Q.value = sfx.synthType === 'wind' ? 4.5 : 1.6;
      bpf.frequency.setValueAtTime(180, t0);
      bpf.frequency.exponentialRampToValueAtTime(sfx.synthType === 'wind' ? 900 : 2200, t0 + dur * 0.45);
      bpf.frequency.exponentialRampToValueAtTime(200, t0 + dur);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.01, t0);
      g.gain.linearRampToValueAtTime(0.85, t0 + dur * 0.45);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
      nSrc.connect(bpf);
      bpf.connect(g);
      g.connect(out);
      nSrc.start(t0);
      break;
    }

    case 'tape_stop': {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(420, t0);
      osc.frequency.exponentialRampToValueAtTime(45, t0 + dur * 0.9);
      const lpf = ctx.createBiquadFilter();
      lpf.type = 'lowpass';
      lpf.frequency.value = 1800;
      g.gain.setValueAtTime(0.55, t0);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
      osc.connect(lpf);
      lpf.connect(g);
      g.connect(out);
      osc.start(t0);
      osc.stop(t0 + dur);
      break;
    }

    case 'glitch': {
      for (let i = 0; i < 8; i++) {
        const start = i * (dur / 8);
        const osc = ctx.createOscillator();
        osc.type = 'square';
        osc.frequency.setValueAtTime(180 + ((i * 317) % 1400), start);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.32, start);
        g.gain.exponentialRampToValueAtTime(0.001, start + dur / 9);
        osc.connect(g);
        g.connect(out);
        osc.start(start);
        osc.stop(start + dur / 8);
      }
      break;
    }

    case 'laugh_chuckle':
    case 'laugh_crowd': {
      const bursts = sfx.synthType === 'laugh_crowd' ? 9 : 6;
      for (let i = 0; i < bursts; i++) {
        const bt = 0.06 + i * 0.2;
        if (bt + 0.16 > dur) break;
        const osc = ctx.createOscillator();
        osc.type = 'sawtooth';
        const baseF = sfx.synthType === 'laugh_crowd' ? 240 - i * 8 : 310 - i * 14;
        osc.frequency.setValueAtTime(baseF, bt);
        osc.frequency.exponentialRampToValueAtTime(baseF * 0.78, bt + 0.14);
        const formant = ctx.createBiquadFilter();
        formant.type = 'bandpass';
        formant.frequency.value = 950;
        formant.Q.value = 3.2;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.01, bt);
        g.gain.linearRampToValueAtTime(0.42, bt + 0.03);
        g.gain.exponentialRampToValueAtTime(0.001, bt + 0.15);
        osc.connect(formant);
        formant.connect(g);
        g.connect(out);
        osc.start(bt);
        osc.stop(bt + 0.16);
      }
      break;
    }

    case 'applause_crowd': {
      for (let i = 0; i < 42; i++) {
        const ct = (i / 42) * (dur - 0.35) + Math.random() * 0.08;
        const nSrc = ctx.createBufferSource();
        nSrc.buffer = createNoiseBuffer(0.09);
        const bpf = ctx.createBiquadFilter();
        bpf.type = 'bandpass';
        bpf.frequency.value = 900 + Math.random() * 1400;
        bpf.Q.value = 1.4;
        const pan = ctx.createStereoPanner();
        pan.pan.value = Math.random() * 1.6 - 0.8;
        const envScale = Math.sin((ct / dur) * Math.PI);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.35 * Math.max(0.25, envScale), ct);
        g.gain.exponentialRampToValueAtTime(0.001, ct + 0.085);
        nSrc.connect(bpf);
        bpf.connect(g);
        g.connect(pan);
        pan.connect(out);
        nSrc.start(ct);
      }
      break;
    }

    case 'single_clap': {
      const nSrc = ctx.createBufferSource();
      nSrc.buffer = createNoiseBuffer(0.18);
      const bpf = ctx.createBiquadFilter();
      bpf.type = 'bandpass';
      bpf.frequency.value = 1400;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.85, t0);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.17);
      nSrc.connect(bpf);
      bpf.connect(g);
      g.connect(out);
      nSrc.start(t0);
      break;
    }

    case 'ocean':
    case 'rain': {
      const nSrc = ctx.createBufferSource();
      nSrc.buffer = createNoiseBuffer(dur);
      const lpf = ctx.createBiquadFilter();
      lpf.type = sfx.synthType === 'ocean' ? 'lowpass' : 'bandpass';
      lpf.frequency.value = sfx.synthType === 'ocean' ? 680 : 2400;
      const g = ctx.createGain();
      if (sfx.synthType === 'ocean') {
        g.gain.setValueAtTime(0.12, t0);
        g.gain.linearRampToValueAtTime(0.68, t0 + dur * 0.45);
        g.gain.linearRampToValueAtTime(0.08, t0 + dur);
      } else {
        g.gain.setValueAtTime(0.05, t0);
        g.gain.linearRampToValueAtTime(0.42, t0 + 0.4);
        g.gain.linearRampToValueAtTime(0.42, t0 + dur - 0.4);
        g.gain.linearRampToValueAtTime(0.01, t0 + dur);
      }
      nSrc.connect(lpf);
      lpf.connect(g);
      g.connect(out);
      nSrc.start(t0);
      break;
    }

    case 'birds': {
      [0.15, 0.55, 1.15, 1.65, 2.2].forEach((bt, idx) => {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        const f = 2200 + idx * 240;
        osc.frequency.setValueAtTime(f, bt);
        osc.frequency.exponentialRampToValueAtTime(f * 1.45, bt + 0.08);
        osc.frequency.exponentialRampToValueAtTime(f * 0.9, bt + 0.18);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.001, bt);
        g.gain.linearRampToValueAtTime(0.32, bt + 0.03);
        g.gain.exponentialRampToValueAtTime(0.001, bt + 0.22);
        osc.connect(g);
        g.connect(out);
        osc.start(bt);
        osc.stop(bt + 0.23);
      });
      break;
    }

    case 'chime':
    case 'ding': {
      [880, 1318.5, 1760].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t0 + idx * 0.04);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.4 / (idx + 1), t0 + idx * 0.04);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
        osc.connect(g);
        g.connect(out);
        osc.start(t0 + idx * 0.04);
        osc.stop(t0 + dur);
      });
      break;
    }

    case 'pop': {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(340, t0);
      osc.frequency.exponentialRampToValueAtTime(980, t0 + 0.08);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.65, t0);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.14);
      osc.connect(g);
      g.connect(out);
      osc.start(t0);
      osc.stop(t0 + 0.15);
      break;
    }

    case 'success': {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        const start = idx * 0.08;
        const osc = ctx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, start);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.28, start);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
        osc.connect(g);
        g.connect(out);
        osc.start(start);
        osc.stop(t0 + dur);
      });
      break;
    }

    case 'shutter': {
      [0, 0.09].forEach((st) => {
        const nSrc = ctx.createBufferSource();
        nSrc.buffer = createNoiseBuffer(0.05);
        const hpf = ctx.createBiquadFilter();
        hpf.type = 'highpass';
        hpf.frequency.value = 1800;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.75, st);
        g.gain.exponentialRampToValueAtTime(0.001, st + 0.045);
        nSrc.connect(hpf);
        hpf.connect(g);
        g.connect(out);
        nSrc.start(st);
      });
      break;
    }
  }

  const rendered = await ctx.startRendering();
  const wavBytes = encodePcmWav(
    [rendered.getChannelData(0), rendered.getChannelData(1)],
    sampleRate,
    24
  );
  const blob = new Blob([wavBytes.slice().buffer], { type: 'audio/wav' });
  sfxBlobCache.set(sfx.id, blob);
  return blob;
}
