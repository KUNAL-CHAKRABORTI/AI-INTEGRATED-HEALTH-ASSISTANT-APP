import { useState, useEffect, useRef } from 'react';
import api from '../services/api';
import { motion } from 'framer-motion';

const SymptomChecker = () => {
  const [symptoms, setSymptoms] = useState([]);
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [voiceSupported, setVoiceSupported] = useState(false);
  const [voiceError, setVoiceError] = useState(null);
  const [permissionStatus, setPermissionStatus] = useState('prompt');
  const recognitionRef = useRef(null);

  useEffect(() => {
    fetchSymptoms();
    initVoiceRecognition();
    checkPermissionStatus();
    
    return () => {
      if (recognitionRef.current) {
        try { recognitionRef.current.stop(); } catch (e) {}
      }
    };
  }, []);

  const checkPermissionStatus = async () => {
    try {
      if (navigator.permissions && navigator.permissions.query) {
        const result = await navigator.permissions.query({ name: 'microphone' });
        setPermissionStatus(result.state);
        result.addEventListener('change', () => setPermissionStatus(result.state));
      }
    } catch (e) { console.log('Permission API not supported'); }
  };

  const requestPermission = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach(track => track.stop());
      setPermissionStatus('granted');
      setVoiceError(null);
      return true;
    } catch (error) {
      setPermissionStatus('denied');
      setVoiceError('Microphone access denied.');
      return false;
    }
  };

  const handleVoiceSearch = (text) => {
    const spoken = text.toLowerCase();
    const foundSymptoms = symptoms.filter(symptom => spoken.includes(symptom.toLowerCase()));
    
    if (foundSymptoms.length > 0) {
      setSelectedSymptoms(prev => [...new Set([...prev, ...foundSymptoms])]);
    } else {
      setVoiceError(`No symptoms recognized from "${text}". Try saying "fever" or "cough".`);
    }
  };

  const createRecognitionInstance = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return null;
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = 'en-US';
    return recognition;
  };

  const setupRecognitionHandlers = (recognition) => {
    recognition.onresult = (event) => {
      let transcript = '';
      for (let i = 0; i < event.results.length; i++) {
        if (event.results[i].isFinal) transcript += event.results[i][0].transcript;
      }
      if (transcript) handleVoiceSearch(transcript);
    };
    recognition.onerror = (event) => {
      setIsListening(false);
      switch (event.error) {
        case 'not-allowed': setVoiceError('Microphone blocked.'); setPermissionStatus('denied'); break;
        case 'no-speech': setVoiceError('No speech detected.'); break;
        case 'audio-capture': setVoiceError('No microphone.'); break;
        default: setVoiceError(`Error: ${event.error}`);
      }
    };
    recognition.onend = () => setIsListening(false);
    recognition.onstart = () => setVoiceError(null);
  };

  const initVoiceRecognition = () => {
    try {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        setVoiceSupported(true);
        recognitionRef.current = createRecognitionInstance();
        if (recognitionRef.current) setupRecognitionHandlers(recognitionRef.current);
      } else {
        setVoiceSupported(false);
      }
    } catch (e) { setVoiceSupported(false); }
  };

  const restartRecognition = () => {
    if (recognitionRef.current) { try { recognitionRef.current.stop(); } catch (e) {} }
    recognitionRef.current = createRecognitionInstance();
    if (recognitionRef.current) setupRecognitionHandlers(recognitionRef.current);
  };

  const startListening = async () => {
    if (permissionStatus === 'denied') { setVoiceError('Microphone blocked.'); return; }
    if (permissionStatus === 'prompt') { const granted = await requestPermission(); if (!granted) return; }
    if (recognitionRef.current && !isListening) {
      restartRecognition();
      setIsListening(true);
      setVoiceError(null);
      try { recognitionRef.current.start(); } 
      catch (e) {
        setIsListening(false);
        try {
          recognitionRef.current = createRecognitionInstance();
          if (recognitionRef.current) { setupRecognitionHandlers(recognitionRef.current); recognitionRef.current.start(); setIsListening(true); }
        } catch (e2) { setVoiceError('Failed to start voice.'); }
      }
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && isListening) { try { recognitionRef.current.stop(); } catch (e) {} setIsListening(false); }
  };

  const toggleSymptom = (symptom) => {
    setSelectedSymptoms(prev => prev.includes(symptom) ? prev.filter(s => s !== symptom) : [...prev, symptom]);
  };

  const handleSearchChange = (e) => setSearchTerm(e.target.value);

  const handleSearchKeyPress = (e) => {
    if (e.key === 'Enter' && searchTerm.length > 1) {
      const matched = symptoms.filter(s => s.toLowerCase().includes(searchTerm.toLowerCase()));
      matched.forEach(symptom => { if (!selectedSymptoms.includes(symptom)) setSelectedSymptoms(prev => [...prev, symptom]); });
      setSearchTerm('');
    }
  };

  const fetchSymptoms = async () => {
    try {
      const response = await api.get('/api/symptoms/symptoms');
      setSymptoms(response.data);
    } catch (error) {
      setSymptoms(['fever', 'cough', 'headache', 'fatigue', 'nausea', 'dizziness', 'sore throat', 'runny nose', 'sneezing', 'body aches', 'shortness of breath', 'chest pain', 'stomach pain', 'diarrhea', 'vomiting', 'loss of appetite', 'insomnia', 'anxiety', 'restlessness', 'skin rash']);
    }
  };

  // Fallback images using reliable sources
  const fallbackImages = {
    cold: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=300&fit=crop',
    flu: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=400&h=300&fit=crop',
    migraine: 'https://images.unsplash.com/photo-1518492104633-130d0cc84637?w=400&h=300&fit=crop',
    gastro: 'https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?w=400&h=300&fit=crop',
    allergies: 'https://images.unsplash.com/photo-1585238342024-78d387f4a707?w=400&h=300&fit=crop',
    anxiety: 'https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=400&h=300&fit=crop',
    depression: 'https://images.unsplash.com/photo-1493836512294-502baa1986e2?w=400&h=300&fit=crop',
    asthma: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=300&fit=crop',
    diabetes: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=400&h=300&fit=crop',
    hypertension: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=400&h=300&fit=crop',
    anemia: 'https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?w=400&h=300&fit=crop',
    covid: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=400&h=300&fit=crop'
  };

  const checkSymptoms = async () => {
    if (selectedSymptoms.length === 0) return;
    setLoading(true);
    try {
      const response = await api.post('/api/symptoms/check', { symptoms: selectedSymptoms });
      setResults(response.data);
    } catch (error) {
      const symptomData = [
{ id: 1, disease: "Common Cold", symptoms: ["cough", "runny nose", "sore throat", "sneezing", "fatigue", "mild fever"], description: "A viral infection of the upper respiratory tract.", severity: "low", treatment: "Rest, hydration, over-the-counter cold medications", recommendedMedicines: [{id:9,name:"Paracetamol 500mg"}], icon: "🤧", image: fallbackImages.cold },
{ id: 2, disease: "Flu (Influenza)", symptoms: ["fever", "body aches", "fatigue", "cough", "headache", "sore throat"], description: "A viral infection that attacks the respiratory system.", severity: "medium", treatment: "Rest, fluids, antiviral medications if prescribed", recommendedMedicines: [{id:9,name:"Paracetamol 500mg"},{id:4,name:"Ibuprofen 200mg"}], icon: "🤒", image: fallbackImages.flu },
        { id: 3, disease: "Migraine", symptoms: ["headache", "nausea", "sensitivity to light", "sensitivity to sound", "dizziness"], description: "A neurological condition causing intense headaches.", severity: "medium", treatment: "Pain relievers, rest in dark room, avoiding triggers", icon: "😫", image: fallbackImages.migraine },
        { id: 4, disease: "Gastroenteritis", symptoms: ["nausea", "vomiting", "diarrhea", "stomach pain", "fever", "fatigue"], description: "Inflammation of the stomach and intestines.", severity: "low", treatment: "Hydration, rest, bland diet", icon: "🤢", image: fallbackImages.gastro },
        { id: 5, disease: "Allergies", symptoms: ["sneezing", "runny nose", "itchy eyes", "watery eyes", "rash", "cough"], description: "Immune system reaction to foreign substances.", severity: "low", treatment: "Antihistamines, avoiding allergens, nasal sprays", icon: "🤧", image: fallbackImages.allergies },
        { id: 6, disease: "Anxiety Disorder", symptoms: ["rapid heartbeat", "shortness of breath", "dizziness", "restlessness", "trouble sleeping", "fatigue"], description: "Mental health condition characterized by worry and fear.", severity: "medium", treatment: "Therapy, medication, lifestyle changes", icon: "😰", image: fallbackImages.anxiety },
        { id: 7, disease: "Depression", symptoms: ["fatigue", "trouble sleeping", "loss of appetite", "feeling sad", "lack of interest"], description: "Mental health disorder affecting mood and daily life.", severity: "high", treatment: "Therapy, medication, support system", icon: "😔", image: fallbackImages.depression },
        { id: 8, disease: "Asthma", symptoms: ["shortness of breath", "wheezing", "cough", "chest tightness", "difficulty breathing"], description: "Chronic condition affecting the airways.", severity: "high", treatment: "Inhalers, avoiding triggers, medication", icon: "😮‍💨", image: fallbackImages.asthma },
        { id: 9, disease: "Diabetes Type 2", symptoms: ["fatigue", "increased thirst", "frequent urination", "blurred vision"], description: "Chronic condition affecting blood sugar levels.", severity: "high", treatment: "Medication, diet changes, exercise", icon: "💉", image: fallbackImages.diabetes },
        { id: 10, disease: "Hypertension", symptoms: ["headache", "shortness of breath", "nosebleeds", "dizziness", "chest pain"], description: "Chronic condition with elevated blood pressure.", severity: "high", treatment: "Medication, diet changes, exercise", icon: "💓", image: fallbackImages.hypertension },
        { id: 11, disease: "Iron Deficiency Anemia", symptoms: ["fatigue", "weakness", "pale skin", "shortness of breath", "dizziness"], description: "Lack of iron in the blood.", severity: "medium", treatment: "Iron supplements, iron-rich diet", icon: "🩸", image: fallbackImages.anemia },
        { id: 12, disease: "COVID-19", symptoms: ["fever", "cough", "shortness of breath", "loss of taste", "loss of smell", "fatigue"], description: "Respiratory illness caused by coronavirus.", severity: "high", treatment: "Rest, hydration, isolation, medical care", icon: "🦠", image: fallbackImages.covid }
      ];
      
      const results = symptomData.filter(disease => disease.symptoms.some(s => selectedSymptoms.includes(s)));
      const resultsWithMatch = results.map(disease => {
        const matchedSymptoms = disease.symptoms.filter(s => selectedSymptoms.includes(s));
        const matchPercentage = Math.round((matchedSymptoms.length / disease.symptoms.length) * 100);
        return { ...disease, matchedSymptoms, matchPercentage };
      }).sort((a, b) => b.matchPercentage - a.matchPercentage);

      // Fallback suggestedMedicines from top matches
      const topMatches = resultsWithMatch.slice(0, 3);
      const fallbackSuggested = [];
      topMatches.forEach(cond => {
        if (cond.recommendedMedicines) {
          cond.recommendedMedicines.forEach(med => {
            if (!fallbackSuggested.some(s => s.id === med.id)) fallbackSuggested.push(med);
          });
        }
      });
      setResults({ inputSymptoms: selectedSymptoms, possibleConditions: resultsWithMatch, suggestedMedicines: fallbackSuggested });
    } finally { setLoading(false); }
  }; 

  const getSeverityColor = (severity) => {
    if (severity === 'high') return 'bg-gradient-to-r from-red-500/20 to-pink-500/20 text-red-300 border border-red-500/30';
    if (severity === 'medium') return 'bg-gradient-to-r from-yellow-500/20 to-orange-500/20 text-yellow-300 border border-yellow-500/30';
    if (severity === 'low') return 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-300 border border-green-500/30';
    return 'bg-gray-500/20 text-gray-300 border border-gray-500/30';
  };

  const filteredSymptoms = symptoms.filter(symptom => symptom.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="relative rounded-2xl overflow-hidden shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-r from-violet-900/90 via-purple-900/80 to-indigo-900/90 z-10"></div>
        <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&h=400&fit=crop" alt="Medical" className="absolute inset-0 w-full h-full object-cover" onError={(e) => e.target.style.display = 'none'} />
        <div className="relative z-20 p-8">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-2xl">🩺</span>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">Symptom Checker</h1>
              <p className="text-purple-200">Select your symptoms to find possible conditions</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Disclaimer */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-gradient-to-r from-amber-900/40 to-orange-900/40 backdrop-blur-sm border border-amber-500/30 rounded-xl p-4">
        <p className="text-amber-200 text-sm flex items-center gap-2">
          <span className="text-xl">⚠️</span>
          <strong>Disclaimer:</strong> This is not medical advice. Please consult a healthcare professional.
        </p>
      </motion.div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Symptom Selection */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="lg:col-span-2">
          <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl border border-white/10 p-6 shadow-2xl">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-8 bg-gradient-to-b from-cyan-400 to-purple-500 rounded-full"></span>
              Select Your Symptoms
            </h2>

            {/* Search and Voice */}
            <div className="flex gap-2 mb-4">
              <div className="flex-1 relative">
                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                  <span className="text-purple-400">🔍</span>
                </div>
                <input type="text" placeholder="Search symptoms..." value={searchTerm} onChange={handleSearchChange} onKeyPress={handleSearchKeyPress} className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-500" />
              </div>
              <button onClick={isListening ? stopListening : startListening} className={`px-4 py-2 rounded-xl font-medium flex items-center gap-2 ${isListening ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white animate-pulse' : 'bg-gradient-to-r from-violet-500 to-purple-500 text-white'}`}>
                <span>🎤</span> {isListening ? 'Stop' : 'Voice'}
              </button>
            </div>

            {/* Voice Status */}
            {isListening && <div className="mb-4 p-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-xl flex items-center gap-2"><span className="w-3 h-3 bg-purple-400 rounded-full animate-pulse"></span><p className="text-purple-200 text-sm">Listening... Say a symptom</p></div>}
            {voiceError && !isListening && <div className="mb-4 p-3 bg-red-500/20 border border-red-500/30 rounded-xl"><p className="text-red-300 text-sm">{voiceError}</p></div>}
            {!voiceSupported && <div className="mb-4 p-3 bg-yellow-500/20 border border-yellow-500/30 rounded-xl"><p className="text-yellow-300 text-sm">Voice not supported. Use Chrome.</p></div>}

            {/* Symptoms Grid */}
            <div className="flex flex-wrap gap-2 mb-4 max-h-64 overflow-y-auto">
              {filteredSymptoms.map((symptom, index) => (
                <motion.button key={symptom} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: index * 0.02 }} onClick={() => toggleSymptom(symptom)} className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${selectedSymptoms.includes(symptom) ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-lg' : 'bg-white/10 text-gray-200 hover:bg-white/20 border border-white/10'}`}>
                  {symptom.charAt(0).toUpperCase() + symptom.slice(1)}
                </motion.button>
              ))}
            </div>

            {filteredSymptoms.length === 0 && <p className="text-gray-400 text-sm mb-4">No symptoms found</p>}

            {/* Selected */}
            {selectedSymptoms.length > 0 && (
              <div className="mb-4 p-4 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/20 rounded-xl">
                <p className="text-cyan-300 text-sm mb-2">✓ Selected: {selectedSymptoms.length} symptoms</p>
                <div className="flex flex-wrap gap-2">
                  {selectedSymptoms.map((symptom) => (
                    <span key={symptom} className="bg-gradient-to-r from-cyan-500/30 to-purple-500/30 text-cyan-200 px-3 py-1 rounded-full text-xs flex items-center gap-2">
                      {symptom} <button onClick={() => toggleSymptom(symptom)} className="hover:text-white font-bold">×</button>
                    </span>
                  ))}
                </div>
              </div>
            )}

            <motion.button onClick={checkSymptoms} disabled={selectedSymptoms.length === 0 || loading} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full py-4 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 text-white font-bold rounded-xl shadow-lg disabled:opacity-50">
              {loading ? 'Analyzing...' : 'Check Symptoms'}
            </motion.button>
          </div>
        </motion.div>

        {/* Side Panel */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="space-y-4">
          <div className="bg-gradient-to-br from-violet-900/60 to-indigo-900/60 backdrop-blur-xl rounded-2xl border border-white/10 p-5">
            <h3 className="text-lg font-bold text-white mb-4">💡 Health Tips</h3>
            <div className="space-y-3">
              <div className="bg-white/5 rounded-xl p-3 border border-white/10"><p className="text-cyan-300 text-sm font-medium">💧 Stay Hydrated</p><p className="text-gray-400 text-xs">Drink at least 8 glasses daily</p></div>
              <div className="bg-white/5 rounded-xl p-3 border border-white/10"><p className="text-purple-300 text-sm font-medium">😴 Quality Sleep</p><p className="text-gray-400 text-xs">Aim for 7-9 hours</p></div>
              <div className="bg-white/5 rounded-xl p-3 border border-white/10"><p className="text-pink-300 text-sm font-medium">🏃 Regular Exercise</p><p className="text-gray-400 text-xs">30 minutes daily</p></div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-cyan-900/60 to-purple-900/60 backdrop-blur-xl rounded-2xl border border-white/10 p-5">
            <h3 className="text-lg font-bold text-white mb-4">Quick Stats</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-green-500/20 rounded-xl p-3 text-center"><p className="text-2xl font-bold text-green-400">8+</p><p className="text-xs text-gray-400">Hours Sleep</p></div>
              <div className="bg-blue-500/20 rounded-xl p-3 text-center"><p className="text-2xl font-bold text-blue-400">2L</p><p className="text-xs text-gray-400">Water/Day</p></div>
              <div className="bg-purple-500/20 rounded-xl p-3 text-center"><p className="text-2xl font-bold text-purple-400">30m</p><p className="text-xs text-gray-400">Exercise</p></div>
              <div className="bg-orange-500/20 rounded-xl p-3 text-center"><p className="text-2xl font-bold text-orange-400">3x</p><p className="text-xs text-gray-400">Meals</p></div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Results */}
      {results && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <span className="w-2 h-8 bg-gradient-to-b from-green-400 to-cyan-500 rounded-full"></span>
            Possible Conditions
          </h2>
          
          {results.possibleConditions.length === 0 ? (
            <div className="text-center py-8"><div className="text-6xl mb-4">🔍</div><p className="text-gray-400">No matching conditions found.</p></div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {results.possibleConditions.slice(0, 6).map((condition) => (
                <motion.div key={condition.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} whileHover={{ scale: 1.02 }} className="bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-xl overflow-hidden">
                  <div className="relative h-32">
                    <img src={condition.image} alt={condition.disease} className="w-full h-full object-cover" onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=300&fit=crop'; }} />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
                    <div className="absolute bottom-2 left-2 text-3xl">{condition.icon}</div>
                  </div>
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-bold text-white">{condition.disease}</h3>
                      <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${getSeverityColor(condition.severity)}`}>{condition.severity.toUpperCase()}</span>
                    </div>
                    <p className="text-gray-300 text-sm mb-3">{condition.description}</p>
                    <div className="bg-green-500/20 rounded-lg p-3 border border-green-500/20 mb-3">
                      <p className="text-xs font-semibold text-green-300 mb-1">💊 Advice:</p>
                      <p className="text-xs text-green-200">{condition.treatment}</p>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="flex flex-wrap gap-1">
                        {condition.matchedSymptoms?.map((symptom) => (<span key={symptom} className="bg-cyan-500/30 text-cyan-200 px-2 py-0.5 rounded-full text-xs">{symptom}</span>))}
                      </div>
                      <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">{condition.matchPercentage}%</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {results?.suggestedMedicines && results.suggestedMedicines.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-8 pt-6 border-t border-white/10">
              <h3 className="text-xl font-bold text-emerald-400 mb-4 flex items-center gap-2">
                💊 Recommended Medicines (Available in Pharmacy)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                {results.suggestedMedicines.map((med) => (
                  <motion.div key={med.id} className="bg-gradient-to-br from-emerald-500/20 to-green-500/20 backdrop-blur-xl rounded-2xl border border-emerald-400/40 p-6 text-center hover:border-emerald-400/70 transition-all shadow-xl hover:shadow-emerald-500/30">
                    <div className="text-4xl mb-4">💊</div>
                    <h4 className="text-lg font-bold text-white mb-2">{med.name}</h4>
                    <p className="text-emerald-300 mb-6">For your symptoms - available now</p>
                    <motion.button 
                      onClick={() => window.location.href = `/pharmacy?add=${med.id}`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full py-3 bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-all"
                    >
                      Buy Now 🛒
                    </motion.button>
                  </motion.div>
                ))}
              </div>
              <motion.button 
                onClick={() => window.location.href = '/pharmacy'}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                whileHover={{ scale: 1.02 }}
                className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold rounded-2xl shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-all"
              >
                🛒 Go to Pharmacy Cart
              </motion.button>
            </motion.div>
          )}

        </motion.div>
      )}
    </div>
  );
};

export default SymptomChecker;

