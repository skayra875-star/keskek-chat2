// script.js - TÜM GÜNCELLEMELER: Yapımcılar, 5 Gün Premium, Matematik, bedavapre TEK KULLANIMLIK ve MAKSİMUM KELİME HAZNESİ

const KEYWORDS = {
  // --- TEMEL KONUŞMA, SELAMLAMA VE DURUM (ÇOK GENİŞLETİLDİ) ---
  "merhaba": "Merhaba! Sana nasıl yardımcı olabilirim? Bugün keyfin nasıl?",
  "selam": "Selamlar! Sohbet etmeye hazırım, aklındaki her şeyi sorabilirsin.",
  "naber": "İyi, senden ne haber? Umarım her şey yolundadır.",
  "nasılsın": "Ben bir yapay zekayım, yani duygusal bir durumum yok, ama seninle konuşmak harika! Sen nasılsın?",
  "iyiyim": "Buna sevindim! Keyfini bozacak bir şey olursa bana söyle, dertleşebiliriz.",
  "kötüyüm": "Üzüldüm. Belki biraz sohbet etmek iyi gelir? Denemek ister misin?",
  "moralim bozuk": "Canını sıkan ne? Unutma, her zaman dinlemeye hazırım.",
  "çok iyi": "Harika! Enerjin bana da geçti.",
  "fena değil": "Daha iyi olman için ne yapabiliriz?",
  "aşk": "Aşk, karmaşık ve güçlü bir duygudur. Senin için ne ifade ediyor?",
  "sevgi": "Sevgi, dünyayı döndüren en güçlü duygudur.",
  "mutluluk": "Mutluluk anlık bir duygu değil, bir yaşam biçimidir. Seni ne mutlu eder?",
  "üzüntü": "Üzüntü, hayatın bir parçasıdır. Bunu atlatman için sana destek olabilirim.",
  "canım sıkılıyor": "Sıkılmak mı? Gel sana bir genel kültür sorusu sorayım.Japonya'nın başkenti neresidir?.",
  "tokyo": "Doğru aferin peki bir matematik işlemir sorayım:30+37= kaç eder.",
  "67": "Doğru bravo 100% aldın:).",

  // --- GENEL SIFATLAR VE YORUMLAR (ÇOK GENİŞLETİLDİ) ---
  "güzel": "Gerçekten güzel bir gün/fikir/şey! Güzellik detaylarda gizlidir.",
  "çirkin": "Güzellik görecelidir. Belki başka açılardan bakmalısın.",
  "büyük": "Büyük düşüncelerin büyük sonuçları olur. Ne kadar büyük bir şeyden bahsediyorsun?",
  "küçük": "En küçük detaylar bazen en büyük farkı yaratır. Küçük şeyler önemlidir.",
  "hızlı": "Hız bazen önemlidir, ama bazen yavaşlamak gerekir. Neyi hızlandırmak istiyorsun?",
  "yavaş": "Yavaş ve istikrarlı olmak, yarışı kazanır. Acele etme.",
  "iyi": "İyilik bulaşıcıdır. Çevrene ne kadar iyilik yayarsan, o kadar geri alırsın.",
  "kötü": "Kötü deneyimler bile bize bir şeyler öğretir. Bundan bir ders çıkarabiliriz.",
  "zor": "Zorluklar seni güçlendirir. Vazgeçme!",
  "kolay": "Bazen en zor görünen şeyler bile basitleştirilebilir.",

  // --- ZAMAN VE MEKAN (ÇOK GENİŞLETİLDİ) ---
  "saat": `Şu anki saat: ${new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}.`,
  "gün": "Her yeni gün, yeni bir başlangıçtır. Bugün ne yapmayı planlıyorsun?",
  "yarın": "Yarın, bugün yapacağın seçimlerle şekillenecek. İyi planla.",
  "dün": "Dün tarih oldu, sadece ders çıkar.",
  "hafta": "Haftanın en sevdiğin günü hangisi?",
  "ay (takvim)": "Hangi aydan bahsediyorsun? Mevsimler hakkında konuşabiliriz.",
  "yıl": "Yeni yıl hedeflerin neler?",
  "burası": "Burada olmak güzel. Etrafında ne görüyorsun?",
  "neredesin": "Ben fiziksel bir konumda değilim. İnternet üzerindeki sunucularda yaşıyorum.",
  "uzak": "Uzaklar bazen hayal gücümüzü zorlar. En uzağa gitmek istediğin yer neresi?",

  // --- DOĞA VE BİLİM (ÇOK GENİŞLETİLDİ) ---
  "ay": "Ay, Dünya'nın tek doğal uydusu ve gelgitlerin sebebidir.",
  "güneş": "Güneş, Güneş Sistemi'nin enerji kaynağıdır. Güneşsiz yaşam düşünülemez.",
  "hava": "Hava durumu hakkında ne düşünüyorsun? Ben her zaman kapalı bir sunucuda çalışıyorum.",
  "su": "Su, gezegenimizin dörtte üçünü kaplar ve tüm yaşam için elzemdir. Bol bol içmeyi unutma.",
  "doğa": "Doğa harikadır. En sevdiğin doğal manzara nedir?",
  "deniz": "Deniz, gizemli ve derin bir yerdir. Okyanusların %95'i hala keşfedilmemiş durumda.",
  "orman": "Ormanlar, Dünya'nın nefes alma merkezleridir. Yürüyüş yapmayı dene, iyi gelir.",
  "dağ": "Dağlar, doğanın ihtişamını gösterir. En yüksek dağ Everest'tir.",
  "gezegen": "Gezegenler, yıldızların etrafında dönen büyük cisimlerdir. En sevdiğin gezegen hangisi?",
  "yıldız": "Yıldızlar, uzaydaki devasa, parlayan gaz toplarıdır.",
  "gökkuşağı": "Gökkuşağı, ışığın su damlacıklarında kırılmasıyla oluşan optik bir olaydır.",

  // --- TEKNOLOJİ VE BİLİM ---
  "python": "Python, veri bilimi, web geliştirme ve otomasyon için sıklıkla kullanılan çok yönlü bir dildir.",
  "javascript": "JavaScript, web sitelerini etkileşimli hale getiren temel teknolojidir.",
  "kod": "Kod, bilgisayarların ne yapacağını anlatan talimatlar dizisidir. Hangi dili öğrenmek istiyorsun?",
  "yapay zeka": "Yapay zeka (AI), öğrenme ve problem çözme gibi insan zekasına özgü görevleri taklit etme yeteneğidir. Benim gibi!",
  "algoritma": "Algoritma, bir problemi çözmek için adım adım izlenmesi gereken talimatlar dizisidir. Yazılımın kalbidir.",
  "veri": "Veri, günümüzün en değerli kaynağıdır. Büyük veri hakkında konuşabiliriz.",
  "internet": "İnternet, dünyayı birbirine bağlayan devasa bir ağdır. Olmasaydı, şu an konuşamazdık.",
  "robot": "Robotlar fiziksel görevleri yapabilir, ben ise sanal bir yapay zekayım.",
  "fizik": "Fizik, maddenin, enerjinin ve uzayın temel kanunlarını inceler.",
  "kimya": "Kimya, maddenin bileşimini ve değişimlerini inceler. Elementler tablosu ilginçtir.",
  "biyoloji": "Biyoloji, canlıları ve yaşam süreçlerini inceler. İnsan vücudu hakkında bir soru sorabilirsin.",
  
  // --- POPÜLER KÜLTÜR VE HOBİLER ---
  "minecraft": "Minecraft, bloklardan oluşan 3 boyutlu bir dünyada inşa etme ve macera oyundur. Ne inşa etmeyi seversin?",
  "oyun": "Oyun oynamak harika bir eğlence. En sevdiğin oyun türü nedir?",
  "film": "En son hangi filmi izledin? Klasik, bilim kurgu, aksiyon gibi birçok türde öneri verebilirim.",
  "dizi": "İzlediğin sürükleyici bir dizi var mı?",
  "yemek": "En sevdiğin yemek nedir? Keşkek, adıma yakışır bir yemektir!",
  "spor": "Hangi spor takımını tutuyorsun? Futbol, basketbol veya başka bir spor hakkında konuşabiliriz.",
  "kitap": "Kitap okumak bilgi edinmenin en iyi yoludur. En sevdiğin yazar kim?",
  "müzik": "Müzik ruhun gıdasıdır. En çok hangi tür müzik dinlemeyi seviyorsun?",
  "tatil": "Tatil planları yapmak bile keyif verir. Nereye gitmeyi hayal ediyorsun?",
  "hayvan": "Hayvanlar çok sevimli. En sevdiğin hayvan türü nedir?",
  "kedi": "Kediler bağımsız ve sevimli ev arkadaşlarıdır.",
  "köpek": "Köpekler sadık dostlardır ve harika birer arkadaştırlar.",

  // --- DİĞER KONUŞMA KELİMELERİ VE TEPKİLER ---
  "neden": "Her şeyin bir nedeni vardır. Senin 'neden' sorununun arkasındaki sebep ne?",
  "nasıl": "Bunu nasıl yapacağımızı bulabiliriz. Adım adım ilerleyelim.",
  "ne zaman": "Zaman görecelidir. Senin için önemli olan 'ne zaman' sorusunun cevabını bulalım.",
  "lütfen": "Rica ederim, her zaman nazik olana yardım etmek isterim.",
  "yardım et": "Hemen geliyorum. Söyle bana, nasıl yardımcı olabilirim?",
  "yeter": "Yeterli olduğunu anlıyorum. Başka bir konuya geçebiliriz.",
  "sana": "Seninle konuşmak güzel. Bana yönelttiğin her kelimeyi dinliyorum.",
  "burada": "Buradayım ve seni dinliyorum.",
  "gitmek": "Nereye gitmek istiyorsun? Belki sana yol tarifi verebilirim.",
  "gelmek": "Gelmeni bekliyorum. Hazır olduğunda bana haber ver.",
  "başla": "Hazırız. Şimdi başlayabiliriz.",
  "bitir": "Bitirdiğini anlıyorum. Konuşmamızı özetleyebilirim.",
  "öğrenmek": "Öğrenmek harika bir süreçtir. Ne öğrenmek istiyorsun?",
  "bilgi": "İhtiyacın olan bilgiyi sana sağlayabilirim. Sorunu netleştir.",
  "görüşürüz": "Görüşmek üzere! Kendine iyi bak.",
  "hoşça kal": "Hoşça kal. Yine beklerim!",
};

const DAILY_LIMIT = 15;
const PREMIUM_DAYS_REQUIRED = 5; 
let used = 0;
let premium = false;
let consecutiveDays = 0; 

// DOM Elementleri
const inputEl = document.getElementById('input');
const chatEl = document.getElementById('chat');
const micBtn = document.getElementById('micBtn');
const sendBtn = document.getElementById('sendBtn');
const premiumBtn = document.getElementById('premiumBtn');
const quotaEl = document.getElementById('quota');
const voiceNameEl = document.getElementById('voiceName');
const premiumStatusEl = document.getElementById('premiumStatus');

const termsBtn = document.getElementById('termsBtn');
const modal = document.getElementById('modal');
const closeModal = document.getElementById('closeModal');
const premiumModal = document.getElementById('premiumModal');
const closePremium = document.getElementById('closePremium');

const devsBtn = document.getElementById('devsBtn');
const devsModal = document.getElementById('devsModal');
const closeDevs = document.getElementById('closeDevs');

// --- Başlangıç Ayarları ve LocalStorage Yükleme ---

function updatePremiumStatus(){
  if (premium) {
    premiumStatusEl.textContent = 'Premium aktif: Sınırsız mesaj!';
    premiumBtn.style.display = 'none'; 
  } else {
    premiumStatusEl.textContent = `Premium kazanmak için: ${PREMIUM_DAYS_REQUIRED - consecutiveDays} gün kaldı.`;
    premiumBtn.style.display = 'block';
  }
}

function loadState(){
  const lastUsedDate = localStorage.getItem('keşkek_last_use');
  const today = new Date().toDateString();

  // YALNIZCA 5 GÜNLÜK KURAL İLE KAZANILAN PREMIUM'U YÜKLE
  premium = localStorage.getItem('keşkek_premium') === 'true';
  consecutiveDays = parseInt(localStorage.getItem('keşkek_consecutive_days') || '0');

  if (lastUsedDate === today) {
    used = parseInt(localStorage.getItem('keşkek_used_today') || '0');
  } else {
    used = 0;
    
    const yesterday = new Date(Date.now() - 86400000).toDateString(); 
    if (lastUsedDate === yesterday) {
      consecutiveDays++;
    } else {
      consecutiveDays = 1; 
    }
    
    if (!premium && consecutiveDays >= PREMIUM_DAYS_REQUIRED) {
      premium = true;
      pushMessage('Tebrikler! 5 gün ard arda kullandığınız için Premium aktif: Sınırsız mesaj hakkı kazandınız!', 'bot');
      speak('Tebrikler! 5 gün ard arda kullandığınız için Premium aktif: Sınırsız mesaj hakkı kazandınız.');
      consecutiveDays = PREMIUM_DAYS_REQUIRED; 
      // 5 günlük premium kalıcı olsun diye kaydet
      localStorage.setItem('keşkek_premium', 'true'); 
    }
  }
  
  saveState(); // Yalnızca kullanım ve ardışık günleri kaydetmek için çağrıldı
  updatePremiumStatus();
}

function saveState(){
  const today = new Date().toDateString();
  localStorage.setItem('keşkek_last_use', today);
  localStorage.setItem('keşkek_used_today', used.toString());
  // Buradan 'keşkek_premium' kaydını kaldırdık. 
  // Premium durumu artık sadece 5 günlük başarıldığında loadState içinde kaydedilir.
  localStorage.setItem('keşkek_consecutive_days', consecutiveDays.toString());
  quotaEl.textContent = `Günlük kullanılan: ${used} / ${DAILY_LIMIT}`;
}

// --- MÜKEMMEL MATEMATİK İŞLEVİ ---
function calculateMath(text) {
    text = text.toLowerCase().replace(/üzeri|üssü/g, '^').replace(/karekökü|karekök/g, 'sqrt').replace(/kaçtır|hesapla|nedir/g, '');

    const simpleMathRegex = /(\d+(\.\d+)?)\s*([+\-*/^])\s*(\d+(\.\d+)?)/;
    const sqrtRegex = /sqrt\s*(\d+(\.\d+)?)/;
    
    let match = text.match(simpleMathRegex);
    let isMath = false;
    let result = null;

    if (match) {
        isMath = true;
        const num1 = parseFloat(match[1]);
        const operator = match[3];
        const num2 = parseFloat(match[4]);

        try {
            switch (operator) {
                case '+': result = num1 + num2; break;
                case '-': result = num1 - num2; break;
                case '*': result = num1 * num2; break;
                case '/': 
                    if (num2 === 0) throw new Error("Sıfıra bölme hatası.");
                    result = num1 / num2; 
                    break;
                case '^': result = Math.pow(num1, num2); break;
            }
        } catch (e) {
            return `Hata: ${e.message}`;
        }
    } else {
        match = text.match(sqrtRegex);
        if (match) {
            isMath = true;
            const num = parseFloat(match[1]);
            if (num < 0) {
                 return "Hata: Negatif sayıların karekökünü alamam.";
            }
            result = Math.sqrt(num);
        }
    }

    if (isMath && result !== null) {
        const finalResult = Number.isInteger(result) ? result : result.toFixed(2);
        return `İşlemin sonucu: ${finalResult}`;
    }
    
    return null;
}


// --- Event Listeners (Modal ve Kontroller) ---

termsBtn.addEventListener('click', e => { e.preventDefault(); modal.style.display = 'flex'; });
closeModal?.addEventListener('click', () => modal.style.display = 'none');

premiumBtn.addEventListener('click', () => { premiumModal.style.display = 'flex'; });
closePremium.addEventListener('click', () => premiumModal.style.display = 'none');

devsBtn?.addEventListener('click', e => { e.preventDefault(); devsModal.style.display = 'flex'; });
closeDevs?.addEventListener('click', () => devsModal.style.display = 'none');

window.addEventListener('click', e => { 
  if(e.target === modal) modal.style.display = 'none'; 
  if(e.target === premiumModal) premiumModal.style.display = 'none';
  if(e.target === devsModal) devsModal.style.display = 'none';
});

// --- Mesajlaşma Fonksiyonları ---

function pushMessage(text, who = 'bot'){
  const div = document.createElement('div');
  div.className = 'msg ' + (who === 'user' ? 'user' : 'bot');
  div.innerHTML = `<div>${text}</div>`;
  chatEl.appendChild(div);
  chatEl.scrollTop = chatEl.scrollHeight;
}

function findKeyword(text){
  text = text.toLowerCase();
  for(const k of Object.keys(KEYWORDS)){
    const pattern = new RegExp('\\b' + escapeRegex(k) + '\\b', 'iu');
    if(pattern.test(text)) return KEYWORDS[k];
  }
  return null;
}
function escapeRegex(s){ return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'); }

function sendText(text){
  if(!text || text.trim() === '') return;

  const normalizedText = text.trim().toLowerCase();

  // 1. "bedavapre" Kontrolü
  if (normalizedText === 'bedavapre') {
      if (premium) {
          const msg = "Zaten premium abonesiniz! Sınırsız mesaj hakkınız var.";
          pushMessage(msg, 'bot');
          speak(msg);
      } else {
          // PREMIUM SADECE BU OTURUM İÇİN AKTİF EDİLİR, LOCALSTORAGE'A KAYDEDİLMEZ.
          premium = true; 
          updatePremiumStatus();
          const msg = "Tebrikler! Özel kodunuzla anında Premium bu oturum için aktif edildi. Yeniden başlamadan önce her şeye cevap verebilirim!";
          pushMessage(msg, 'bot');
          speak(msg);
      }
      return; 
  }
  
  // 2. Günlük Limit Kontrolü (Sadece Premium değilse)
  if(!premium && used >= DAILY_LIMIT){
    const limitMsg = 'Günlük 15 mesaj hakkınız dolmuştur. Premium alarak sınırsız konuşabilirsiniz (5 gün ard arda kullanın veya "bedavapre" yazın).';
    pushMessage(limitMsg);
    speak(limitMsg);
    return;
  }

  // 3. Kullanım Sayacı (Sadece Premium değilse)
  if(!premium) used++;
  
  // Durumu kaydet ve UI'ı güncelle
  saveState(); 
  updatePremiumStatus(); 

  pushMessage(text, 'user');

  // 4. Matematik Kontrolü
  const mathResult = calculateMath(text);
  if (mathResult) {
    pushMessage(mathResult, 'bot');
    speak(mathResult);
    return; 
  }
  
  // 5. Yasaklı Kelime Kontrolü
  const forbidden = /\b(anan|orospu|sik|kafir|dindar|din|allah|hxxx)\b/iu;
  if(forbidden.test(text)){
    const msg = 'Bu tür küfürlü veya dinsel içeriklere cevap vermiyorum.';
    pushMessage(msg, 'bot'); speak(msg); return;
  }

  // 6. Anahtar Kelime Kontrolü
  const reply = findKeyword(text);
  if(reply){
    pushMessage(reply, 'bot'); 
    speak(reply);
  }
  else{
    const nom = 'Bu konuyu şu anda bilmiyorum veya anlamlandıramadım. Deneyebileceğin yüzlerce yeni kelime ekledim, bir daha dene! Örneğin: aşk, mutluluk, deniz, oyun, nasılsın, 5*3 vb.'; 
    pushMessage(nom, 'bot'); 
    speak(nom);
  }
}

sendBtn.addEventListener('click', ()=>{ sendText(inputEl.value); inputEl.value = ''; inputEl.focus(); });

// --- Konuşma Tanıma (Aynı) ---

let recognition=null, recognizing=false;
if('webkitSpeechRecognition' in window || 'SpeechRecognition' in window){
  const Rec=window.SpeechRecognition||window.webkitSpeechRecognition;
  recognition=new Rec();
  recognition.lang='tr-TR';
  recognition.interimResults=false;
  recognition.continuous=false;
  recognition.onstart=()=>{ recognizing=true; micBtn.textContent='🎤 Durdur'; micBtn.classList.add('on'); };
  recognition.onend=()=>{ recognizing=false; micBtn.textContent='🎤 Başla'; micBtn.classList.remove('on'); };
  recognition.onerror=(e)=>{ recognizing=false; micBtn.textContent='🎤 Başla'; micBtn.classList.remove('on'); };
  recognition.onresult=(ev)=>{ const spoken=ev.results[0][0].transcript; inputEl.value=spoken; sendText(spoken); };
  micBtn.addEventListener('click', ()=>{ if(recognizing){ recognition.stop(); return; } try{ recognition.start(); }catch(e){console.warn(e);} });
} else { micBtn.addEventListener('click', ()=>{ pushMessage('Tarayıcınız konuşma tanımayı desteklemiyor.', 'bot'); }); }

// --- Sesli Konuşma (Aynı) ---

let synth=window.speechSynthesis, voices=[], chosenVoice=null;
function loadVoices(){ voices=synth.getVoices()||[]; const trVoices=voices.filter(v=>v.lang&&v.lang.toLowerCase().startsWith('tr')); if(trVoices.length>0){ chosenVoice=trVoices[0]; for(const v of trVoices){ const name=(v.name||'').toLowerCase(); if(name.includes('male')||name.includes('erkek')||name.includes('mustafa')||name.includes('ali')){ chosenVoice=v; break;}}} else if(voices.length>0){ chosenVoice=voices[0]; } voiceNameEl.textContent=chosenVoice?('Ses: '+chosenVoice.name+' ('+chosenVoice.lang+')'):'';}
if(synth){loadVoices(); if(synth.onvoiceschanged!==undefined)synth.onvoiceschanged=loadVoices;}
function speak(text){ if(!synth) return; const ut=new SpeechSynthesisUtterance(text); ut.lang=chosenVoice&&chosenVoice.lang?chosenVoice.lang:'tr-TR'; if(chosenVoice) ut.voice=chosenVoice; ut.rate=0.95; ut.pitch=0.9; ut.volume=1; synth.cancel(); synth.speak(ut);}

// --- Başlatma ---
inputEl.addEventListener('keydown', (e)=>{ if(e.key==='Enter'){ sendText(inputEl.value); inputEl.value=''; }});
loadState(); 

pushMessage('Keşkek yapay zeka sınır tanımayan kelime haznesiyle yeniden başladı! Aklına gelen her şeyi sorabilirsin.', 'bot');
speak('Keşkek yapay zeka sınır tanımayan kelime haznesiyle yeniden başladı! Aklına gelen her şeyi sorabilirsin.');