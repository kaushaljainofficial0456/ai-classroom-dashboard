import { useState, useEffect } from 'react';
import { 
  Camera, AlertTriangle, Video, HardDrive, BedDouble, UserX, Activity, 
  CheckCircle, MapPin, Calendar, Clock, Building, ShieldAlert, Cpu, 
  TerminalSquare, LayoutDashboard, Video as VideoIcon, Server, Settings, Zap 
} from 'lucide-react';

function App() {
  const [systemState, setSystemState] = useState('normal'); 
  const [events, setEvents] = useState([]);
  const [storageSaved, setStorageSaved] = useState(68);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [fps, setFps] = useState(30);
  
  // Real-time security clock & simulated FPS fluctuation
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    const fpsTimer = setInterval(() => setFps(Math.floor(Math.random() * (32 - 28 + 1) + 28)), 2000);
    return () => { clearInterval(timer); clearInterval(fpsTimer); };
  }, []);

  const triggerNormal = () => setSystemState('normal');
  
  const triggerAnomaly = (type, anomalyName, location, severity) => {
    setSystemState(type);
    const newEvent = {
      id: Date.now(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      day: new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
      type,
      anomalyName,
      location,
      severity
    };
    setEvents(prev => [newEvent, ...prev]);
    setStorageSaved(prev => Math.max(0, prev - 1)); 
  };

  return (
    <div className="flex h-screen bg-[#050914] text-slate-300 font-sans overflow-hidden selection:bg-blue-500/30">
      
      {/* ----------------- SIDEBAR ----------------- */}
      <aside className="w-64 bg-[#0a0f1c] border-r border-slate-800/60 flex flex-col hidden md:flex z-20 shadow-[4px_0_24px_rgba(0,0,0,0.2)]">
        <div className="p-6 border-b border-slate-800/60 flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-lg shadow-[0_0_15px_rgba(37,99,235,0.4)]">
            <ShieldAlert className="text-white" size={20} />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white tracking-wide uppercase">AI Monitor</h2>
            <p className="text-[10px] text-blue-400 font-mono tracking-widest">v2.1.0 Enterprise</p>
          </div>
        </div>
        
        <nav className="flex-1 px-4 py-6 flex flex-col gap-2">
          <a href="#" className="flex items-center gap-3 px-4 py-3 bg-blue-900/20 text-blue-400 rounded-xl border border-blue-800/30 font-medium text-sm transition-all">
            <LayoutDashboard size={18} /> Overview
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-slate-300 hover:bg-slate-800/30 rounded-xl font-medium text-sm transition-all">
            <VideoIcon size={18} /> Live Feeds
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-slate-300 hover:bg-slate-800/30 rounded-xl font-medium text-sm transition-all">
            <Server size={18} /> Storage Nodes
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-slate-300 hover:bg-slate-800/30 rounded-xl font-medium text-sm transition-all">
            <Settings size={18} /> Configuration
          </a>
        </nav>

        <div className="p-4 m-4 bg-slate-900/50 rounded-xl border border-slate-800 text-xs flex flex-col gap-2">
          <div className="flex justify-between items-center text-slate-400">
            <span>System Health</span>
            <span className="text-emerald-400">100%</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-1.5">
            <div className="bg-emerald-500 h-1.5 rounded-full w-full"></div>
          </div>
        </div>
      </aside>

      {/* ----------------- MAIN CONTENT AREA ----------------- */}
      <main className="flex-1 flex flex-col h-screen relative">
        
        <div className="absolute top-0 left-0 w-full h-[300px] bg-blue-900/5 blur-[120px] pointer-events-none"></div>

        {/* TOP HEADER (Corrected) */}
        <header className="h-20 bg-[#0a0f1c]/80 backdrop-blur-md border-b border-slate-800/60 px-8 flex justify-between items-center z-10">
          <div>
            {/* Software Name is now the primary H1 */}
            <h1 className="text-xl font-bold text-white flex items-center gap-2 tracking-wide">
              <Camera size={20} className="text-blue-500" />
              AI-Based Classroom Monitoring
            </h1>
            {/* College Name relegated to a location badge/sub-text */}
            <div className="flex items-center gap-2 mt-1">
              <Building size={14} className="text-slate-500" />
              <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold">
                Active Node: Ramaiah Institute of Technology <span className="mx-1 opacity-50">|</span> Dept. of AI & Data Science
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-4 mr-4 text-xs font-mono font-medium text-slate-400 bg-slate-900/50 px-4 py-2 rounded-lg border border-slate-800">
              <span className="flex items-center gap-1.5"><Calendar size={14} className="text-blue-500"/> {currentTime.toLocaleDateString()}</span>
              <span className="w-px h-4 bg-slate-700"></span>
              <span className="flex items-center gap-1.5 text-slate-300"><Clock size={14} className="text-blue-500"/> {currentTime.toLocaleTimeString()}</span>
            </div>
            
            <div className="h-10 w-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-sm font-bold text-slate-300">
              AD
            </div>
          </div>
        </header>

        {/* DASHBOARD GRID */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar relative z-10">
          
          {/* Metrics Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-[#0f1523] border border-slate-800/80 rounded-xl p-4 shadow-lg flex items-center gap-4">
              <div className={`p-3 rounded-lg ${systemState === 'normal' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
                <Cpu size={24} />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">Inference Engine</p>
                <p className="text-sm font-bold text-white flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full animate-pulse ${systemState === 'normal' ? 'bg-emerald-500' : 'bg-red-500'}`}></span>
                  Active Pipeline
                </p>
              </div>
            </div>
            
            <div className="bg-[#0f1523] border border-slate-800/80 rounded-xl p-4 shadow-lg flex items-center gap-4">
              <div className="p-3 rounded-lg bg-blue-500/10 text-blue-400">
                <HardDrive size={24} />
              </div>
              <div className="w-full">
                <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1 flex justify-between">
                  <span>Storage Optimization</span>
                  <span className="text-blue-400">{storageSaved}%</span>
                </p>
                <div className="w-full bg-slate-900 rounded-full h-1.5 mt-2">
                  <div className="bg-blue-500 h-1.5 rounded-full transition-all duration-500" style={{width: `${storageSaved}%`}}></div>
                </div>
              </div>
            </div>

            <div className="bg-[#0f1523] border border-slate-800/80 rounded-xl p-4 shadow-lg flex items-center gap-4 hidden md:flex">
              <div className="p-3 rounded-lg bg-indigo-500/10 text-indigo-400">
                <Zap size={24} />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">Processing Speed</p>
                <p className="text-lg font-mono font-bold text-white">
                  {fps} <span className="text-xs text-slate-500">FPS</span>
                </p>
              </div>
            </div>

            <div className="bg-[#0f1523] border border-slate-800/80 rounded-xl p-4 shadow-lg flex items-center gap-4 hidden md:flex">
               <div className="p-3 rounded-lg bg-purple-500/10 text-purple-400">
                <Activity size={24} />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">Network Latency</p>
                <p className="text-lg font-mono font-bold text-white">
                  12 <span className="text-xs text-slate-500">ms</span>
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            
            {/* Left Column (Monitor & Controls) */}
            <div className="xl:col-span-2 flex flex-col gap-6">
              
              {/* AI Vision Monitor (HUD) */}
              <div className={`relative flex-1 min-h-[450px] rounded-2xl border flex items-center justify-center shadow-2xl transition-all duration-500 bg-[#060a12] overflow-hidden
                ${systemState === 'normal' ? 'border-slate-800' : 
                  systemState === 'fighting' ? 'border-red-500/40 shadow-[0_0_40px_rgba(239,68,68,0.1)]' : 
                  'border-yellow-500/40 shadow-[0_0_40px_rgba(234,179,8,0.1)]'}`}
              >
                <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(to_right,#ffffff1a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff1a_1px,transparent_1px)] bg-[size:32px_32px]"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#060a12] via-transparent to-transparent"></div>

                <div className="relative z-10 flex flex-col items-center justify-center text-center p-8">
                  {systemState === 'normal' && (
                    <div className="flex flex-col items-center">
                      <div className="relative mb-8">
                        <div className="absolute inset-0 bg-emerald-500/20 blur-xl rounded-full"></div>
                        <Camera size={56} className="text-emerald-400 relative z-10" />
                      </div>
                      <p className="text-2xl font-semibold text-white tracking-wide">Surveillance Active</p>
                      <p className="text-sm text-slate-500 mt-3 max-w-sm font-mono">
                        &gt; Awaiting anomaly detection triggers...<br/>
                        &gt; Spatial mapping running in background.
                      </p>
                    </div>
                  )}
                  
                  {systemState === 'sleeping' && (
                    <div className="flex flex-col items-center animate-in fade-in zoom-in duration-300">
                      <BedDouble size={72} className="mb-6 text-yellow-500" />
                      <p className="text-4xl font-black text-yellow-400 uppercase tracking-widest drop-shadow-[0_0_15px_rgba(250,204,21,0.3)]">Sleeping Detected</p>
                      <div className="flex gap-4 mt-6 text-yellow-300 bg-yellow-950/40 px-6 py-2.5 rounded-lg border border-yellow-500/30 backdrop-blur-sm">
                        <span className="flex items-center gap-2 font-mono text-sm uppercase"><MapPin size={16}/> AI Lab - Room 402</span>
                      </div>
                    </div>
                  )}
                  
                  {systemState === 'fighting' && (
                    <div className="flex flex-col items-center animate-in fade-in zoom-in duration-300">
                      <Activity size={72} className="mb-6 text-red-500 animate-pulse" />
                      <p className="text-4xl font-black text-red-500 uppercase tracking-widest drop-shadow-[0_0_15px_rgba(239,68,68,0.4)]">Fighting Detected</p>
                      <div className="flex gap-4 mt-6 text-red-300 bg-red-950/40 px-6 py-2.5 rounded-lg border border-red-500/30 backdrop-blur-sm">
                        <span className="flex items-center gap-2 font-mono text-sm uppercase"><MapPin size={16}/> Main Lecture Hall</span>
                      </div>
                    </div>
                  )}
                  
                  {systemState === 'restricted' && (
                    <div className="flex flex-col items-center animate-in fade-in zoom-in duration-300">
                      <UserX size={72} className="mb-6 text-orange-500" />
                      <p className="text-4xl font-black text-orange-500 uppercase tracking-widest drop-shadow-[0_0_15px_rgba(249,115,22,0.3)]">Restricted Zone Alert</p>
                      <div className="flex gap-4 mt-6 text-orange-300 bg-orange-950/40 px-6 py-2.5 rounded-lg border border-orange-500/30 backdrop-blur-sm">
                        <span className="flex items-center gap-2 font-mono text-sm uppercase"><MapPin size={16}/> Server Room Corridor</span>
                      </div>
                    </div>
                  )}
                </div>
                
                {systemState !== 'normal' && (
                  <div className="absolute top-6 right-6 flex items-center gap-3 bg-[#0a0f1c]/90 border border-red-500/50 rounded-lg px-4 py-2 shadow-lg backdrop-blur-md">
                    <div className="w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse"></div>
                    <span className="text-red-400 font-bold text-xs tracking-widest uppercase">Smart Recording Initiated</span>
                  </div>
                )}
                
                <div className="absolute bottom-6 left-6 text-[10px] font-mono text-slate-500 uppercase tracking-widest bg-[#0a0f1c]/80 px-3 py-1.5 rounded-md border border-slate-800">
                  Cam_Node_01 // 1080p
                </div>
              </div>

              {/* Presenter Tactical Controls */}
              <div className="bg-[#0f1523] p-5 rounded-2xl border border-slate-800/80 shadow-xl">
                 <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-2 text-slate-400">
                      <TerminalSquare size={16} className="text-blue-500" />
                      <h3 className="text-xs font-bold uppercase tracking-widest">Simulation Control Board (Demo Only)</h3>
                    </div>
                    <span className="text-[10px] text-slate-500 font-mono">Override Mode: Active</span>
                 </div>
                 
                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                   <button 
                     onClick={triggerNormal}
                     className="bg-[#1a2333] hover:bg-[#232e42] text-slate-300 px-4 py-3 rounded-xl text-xs uppercase tracking-widest font-bold transition-all duration-200 border border-slate-700/50 hover:border-slate-500">
                     Reset State
                   </button>
                   
                   <button 
                     onClick={() => triggerAnomaly('sleeping', 'Sleeping on Desk', 'AI Lab - Room 402', 'medium')}
                     className="bg-yellow-500/5 hover:bg-yellow-500/10 text-yellow-500 px-4 py-3 rounded-xl text-xs uppercase tracking-widest font-bold transition-all duration-200 border border-yellow-500/20 hover:border-yellow-500/40 flex items-center justify-center gap-2">
                     <BedDouble size={14}/> Inject Sleep
                   </button>
                   
                   <button 
                     onClick={() => triggerAnomaly('restricted', 'Standing on Bench', 'Classroom 301', 'medium')}
                     className="bg-orange-500/5 hover:bg-orange-500/10 text-orange-500 px-4 py-3 rounded-xl text-xs uppercase tracking-widest font-bold transition-all duration-200 border border-orange-500/20 hover:border-orange-500/40 flex items-center justify-center gap-2">
                     <UserX size={14}/> Inject Stand
                   </button>
                   
                   <button 
                     onClick={() => triggerAnomaly('fighting', 'Velocity Altercation', 'Main Lecture Hall', 'high')}
                     className="bg-red-500/5 hover:bg-red-500/10 text-red-500 px-4 py-3 rounded-xl text-xs uppercase tracking-widest font-bold transition-all duration-200 border border-red-500/20 hover:border-red-500/40 flex items-center justify-center gap-2">
                     <Activity size={14}/> Inject Fight
                   </button>
                 </div>
              </div>
            </div>

            {/* ----------------- RIGHT COLUMN (LOGS) ----------------- */}
            <div className="bg-[#0f1523] rounded-2xl border border-slate-800/80 flex flex-col h-[600px] xl:h-auto shadow-xl overflow-hidden relative">
              
              <div className="p-5 border-b border-slate-800 flex justify-between items-center bg-[#0a0f1c]/50">
                <h2 className="font-bold text-sm uppercase tracking-widest flex items-center gap-2 text-slate-200">
                  <HardDrive size={16} className="text-blue-500" />
                  Event Archive
                </h2>
                <span className="text-[10px] font-bold uppercase tracking-widest bg-emerald-500/10 text-emerald-400 px-2.5 py-1 rounded-full border border-emerald-500/20">
                  Saving Active
                </span>
              </div>
              
              <div className="p-4 flex-1 overflow-y-auto flex flex-col gap-3 custom-scrollbar">
                {events.map((event) => (
                  <div 
                    key={event.id} 
                    className={`group relative p-4 rounded-xl bg-[#151c2c] border border-slate-800/80 transition-all duration-200 animate-in slide-in-from-right-4
                      ${event.severity === 'high' ? 'border-l-[3px] border-l-red-500' : 
                        event.severity === 'medium' && event.type === 'sleeping' ? 'border-l-[3px] border-l-yellow-500' : 
                        'border-l-[3px] border-l-orange-500'}`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className={`font-bold text-sm tracking-wide ${event.severity === 'high' ? 'text-red-400' : event.type === 'sleeping' ? 'text-yellow-400' : 'text-orange-400'}`}>
                        {event.anomalyName}
                      </h4>
                      <span className="text-[10px] text-slate-400 font-mono font-medium">{event.time}</span>
                    </div>
                    
                    <div className="flex flex-col gap-2 mt-3 bg-[#0a0f1c] p-3 rounded-lg border border-slate-800">
                      <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
                        <span className="flex items-center gap-1.5"><MapPin size={12} className="text-blue-500" /> Location:</span>
                        <span className="text-slate-300">{event.location}</span>
                      </div>
                    </div>

                    <div className="mt-3 pt-3 flex justify-end">
                      <button className="text-[10px] uppercase tracking-wider font-bold flex items-center gap-1.5 bg-[#0a0f1c] text-slate-300 px-3 py-1.5 rounded-lg hover:text-white hover:bg-blue-600 transition-colors border border-slate-700/50 shadow-sm">
                        <Video size={12} /> Access .avi
                      </button>
                    </div>
                  </div>
                ))}
                
                {events.length === 0 && (
                  <div className="flex-1 flex flex-col items-center justify-center text-slate-500 text-sm gap-4 opacity-50">
                    <ShieldAlert size={48} className="text-slate-600" />
                    <div className="text-center">
                      <p className="font-bold tracking-widest uppercase mb-1">Database Empty</p>
                      <p className="text-xs font-mono">No anomalies logged in current session.</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}

export default App;