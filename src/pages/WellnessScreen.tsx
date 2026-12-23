import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Headphones,
  Smile,
  BookOpen,
  Library,
  Play,
  Pause,
  Heart,
  Search,
  Trash2,
  ExternalLink,
  RotateCcw,
  RotateCw,
  AlertCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MEDITATION_TRACKS, HEALTH_RESOURCES } from '../data/mockData';
import { Card } from '../components/ui/CommonUI';
import { MeditationTrack, MoodLevel, HealthResource } from '../types';

const MOODS: { level: MoodLevel; emoji: string }[] = [
  { level: 'Very Low', emoji: '😔' },
  { level: 'Low', emoji: '😕' },
  { level: 'Okay', emoji: '😐' },
  { level: 'Good', emoji: '🙂' },
  { level: 'Great', emoji: '😊' },
];

export const WellnessScreen: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialTab = (searchParams.get('tab') as 'meditations' | 'mood' | 'journal' | 'resources') || 'meditations';
  const [activeTab, setActiveTab] = useState<'meditations' | 'mood' | 'journal' | 'resources'>(initialTab);

  const {
    moodEntries,
    addMoodEntry,
    deleteMoodEntry,
    journalEntries,
    addJournalEntry,
    deleteJournalEntry,
    favoriteMeditations,
    toggleFavoriteMeditation,
    favoriteResources,
    toggleFavoriteResource,
  } = useApp();

  // Audio player state
  const [activeTrack, setActiveTrack] = useState<MeditationTrack>(MEDITATION_TRACKS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [speed, setSpeed] = useState<1 | 1.25 | 1.5>(1);

  useEffect(() => {
    if (!isPlaying || !activeTrack.audioAvailable) return;
    const interval = setInterval(() => {
      setProgress((p) => (p + 1 >= activeTrack.durationSeconds ? 0 : p + 1));
    }, 1000 / speed);
    return () => clearInterval(interval);
  }, [isPlaying, activeTrack, speed]);

  // Mood state
  const [newMood, setNewMood] = useState<MoodLevel>('Good');
  const [moodNote, setMoodNote] = useState('');

  // Journal state
  const [jTitle, setJTitle] = useState('');
  const [jContent, setJContent] = useState('');
  const [jSearch, setJSearch] = useState('');

  // Resources state
  const [resSearch, setResSearch] = useState('');
  const [resGroup, setResGroup] = useState<'All' | 'Mental Health' | 'Physical Health'>('All');
  const [selectedResource, setSelectedResource] = useState<HealthResource | null>(null);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const filteredJournal = journalEntries.filter(
    (j) =>
      j.title.toLowerCase().includes(jSearch.toLowerCase()) ||
      j.content.toLowerCase().includes(jSearch.toLowerCase())
  );

  const filteredResources = HEALTH_RESOURCES.filter((r) => {
    const matchesGroup = resGroup === 'All' || r.group === resGroup;
    const matchesQuery =
      r.title.toLowerCase().includes(resSearch.toLowerCase()) ||
      r.category.toLowerCase().includes(resSearch.toLowerCase());
    return matchesGroup && matchesQuery;
  });

  return (
    <div className="min-h-full bg-[#F2F6F3] pb-6 animate-fade-in">
      {/* Flush Native Header & 4-Tab Bar */}
      <div className="bg-[#FAF9F6] border-b border-[#DCE6DF] sticky top-0 z-10">
        <div className="px-4 pt-3 pb-2">
          <h1 className="text-lg font-semibold text-[#20332B]">Wellness Hub</h1>
        </div>
        <div className="grid grid-cols-4 px-1">
          {[
            { id: 'meditations', label: 'Meditate', icon: Headphones },
            { id: 'mood', label: 'Mood', icon: Smile },
            { id: 'journal', label: 'Journal', icon: BookOpen },
            { id: 'resources', label: 'Library', icon: Library },
          ].map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id as typeof activeTab)}
                className={`relative flex flex-col items-center justify-center py-2 text-[11px] font-semibold transition-colors cursor-pointer ${
                  active ? 'text-[#355C50]' : 'text-[#6D8278]'
                }`}
              >
                <Icon className="w-4 h-4 mb-0.5" strokeWidth={active ? 2.1 : 1.75} />
                <span>{t.label}</span>
                {active && (
                  <span className="absolute bottom-0 left-2 right-2 h-[2.5px] rounded-t-full bg-[#355C50]" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="px-3.5 pt-3.5 space-y-4">

      {activeTab === 'meditations' && (
        <div className="space-y-4">
          {/* Player */}
          <Card className="bg-[#355C50] text-[#FAF9F6] border-none space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] text-[#E5EFE8]">{activeTrack.category}</p>
                <h2 className="text-base font-semibold mt-0.5">{activeTrack.title}</h2>
              </div>
              <button
                type="button"
                onClick={() => toggleFavoriteMeditation(activeTrack.id)}
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center cursor-pointer"
              >
                <Heart
                  className={`w-4 h-4 ${
                    favoriteMeditations.includes(activeTrack.id) ? 'fill-white text-white' : 'text-[#E5EFE8]'
                  }`}
                />
              </button>
            </div>

            {activeTrack.audioAvailable ? (
              <>
                <div className="space-y-1">
                  <input
                    type="range"
                    min={0}
                    max={activeTrack.durationSeconds}
                    value={progress}
                    onChange={(e) => setProgress(Number(e.target.value))}
                    className="w-full accent-[#E5EFE8]"
                  />
                  <div className="flex justify-between text-[10px] text-[#E5EFE8]">
                    <span>{formatTime(progress)}</span>
                    <span>{formatTime(activeTrack.durationSeconds)}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={() => setSpeed(speed === 1 ? 1.25 : speed === 1.25 ? 1.5 : 1)}
                    className="text-xs font-medium px-2.5 py-1 rounded-lg bg-white/10 cursor-pointer"
                  >
                    {speed}x
                  </button>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setProgress((p) => Math.max(0, p - 15))}
                      className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-white/10 cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="w-11 h-11 rounded-full bg-[#FAF9F6] text-[#355C50] flex items-center justify-center cursor-pointer"
                    >
                      {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => setProgress((p) => Math.min(activeTrack.durationSeconds, p + 15))}
                      className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-white/10 cursor-pointer"
                    >
                      <RotateCw className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="w-10" />
                </div>
              </>
            ) : (
              <div className="rounded-xl bg-white/10 p-3 flex items-center gap-2 text-xs text-[#E5EFE8]">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>Sample audio currently unavailable for this track.</span>
              </div>
            )}
          </Card>

          <div className="space-y-2">
            {MEDITATION_TRACKS.map((track) => (
              <Card
                key={track.id}
                onClick={() => {
                  setActiveTrack(track);
                  setProgress(0);
                  setIsPlaying(track.audioAvailable);
                }}
                className={activeTrack.id === track.id ? 'border-[#355C50]' : ''}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-[#20332B]">{track.title}</p>
                    <p className="text-[11px] text-[#527D69] mt-0.5">
                      {track.category} · {track.durationLabel}
                    </p>
                  </div>
                  <Play className="w-4 h-4 text-[#355C50]" />
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'mood' && (
        <div className="space-y-4">
          <Card className="space-y-3">
            <h2 className="text-sm font-semibold text-[#20332B]">Log Mood Check-in</h2>
            <div className="grid grid-cols-5 gap-1.5">
              {MOODS.map((m) => (
                <button
                  key={m.level}
                  type="button"
                  onClick={() => setNewMood(m.level)}
                  className={`py-2 rounded-xl border text-center cursor-pointer ${
                    newMood === m.level ? 'bg-[#E5EFE8] border-[#355C50]' : 'bg-[#FAF9F6] border-[#E5EFE8]'
                  }`}
                >
                  <div className="text-lg">{m.emoji}</div>
                  <div className="text-[10px] font-medium mt-1">{m.level}</div>
                </button>
              ))}
            </div>
            <input
              type="text"
              value={moodNote}
              onChange={(e) => setMoodNote(e.target.value)}
              placeholder="Optional reflection note..."
              className="w-full h-10 px-3 rounded-xl bg-[#FAF9F6] border border-[#E5EFE8] text-xs"
            />
            <button
              type="button"
              onClick={() => {
                addMoodEntry(newMood, moodNote.trim() || undefined);
                setMoodNote('');
              }}
              className="w-full h-10 rounded-xl bg-[#355C50] text-[#FAF9F6] text-xs font-semibold cursor-pointer"
            >
              Save Check-in
            </button>
          </Card>

          <div className="space-y-2">
            <h3 className="text-xs font-semibold text-[#527D69] uppercase tracking-wider px-1">
              Mood History (Non-Diagnostic)
            </h3>
            {moodEntries.map((entry) => (
              <Card key={entry.id} className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold text-[#20332B]">{entry.mood}</p>
                  {entry.note && <p className="text-xs text-[#527D69] mt-0.5">{entry.note}</p>}
                  <p className="text-[10px] text-[#527D69]/80 mt-1">
                    {new Date(entry.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => deleteMoodEntry(entry.id)}
                  aria-label="Delete mood entry"
                  className="p-2 text-[#527D69] hover:text-red-600 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </Card>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'journal' && (
        <div className="space-y-4">
          <Card className="space-y-2.5">
            <h2 className="text-sm font-semibold text-[#20332B]">Private Personal Journal</h2>
            <p className="text-[11px] text-[#527D69]">
              Stored locally on your device. Not shared with your provider automatically.
            </p>
            <input
              type="text"
              value={jTitle}
              onChange={(e) => setJTitle(e.target.value)}
              placeholder="Entry title..."
              className="w-full h-10 px-3 rounded-xl bg-[#FAF9F6] border border-[#E5EFE8] text-xs"
            />
            <textarea
              rows={3}
              value={jContent}
              onChange={(e) => setJContent(e.target.value)}
              placeholder="Write your thoughts..."
              className="w-full p-3 rounded-xl bg-[#FAF9F6] border border-[#E5EFE8] text-xs"
            />
            <button
              type="button"
              onClick={() => {
                if (!jTitle.trim() || !jContent.trim()) return;
                addJournalEntry(jTitle.trim(), jContent.trim());
                setJTitle('');
                setJContent('');
              }}
              className="w-full h-10 rounded-xl bg-[#355C50] text-[#FAF9F6] text-xs font-semibold cursor-pointer"
            >
              Save Journal Entry
            </button>
          </Card>

          <div className="relative">
            <Search className="w-4 h-4 text-[#527D69] absolute left-3 top-3" />
            <input
              type="text"
              value={jSearch}
              onChange={(e) => setJSearch(e.target.value)}
              placeholder="Search journal..."
              className="w-full h-10 pl-9 pr-3 rounded-xl bg-white border border-[#E5EFE8] text-xs"
            />
          </div>

          <div className="space-y-2">
            {filteredJournal.map((j) => (
              <Card key={j.id} className="space-y-1">
                <div className="flex items-start justify-between">
                  <p className="text-xs font-semibold text-[#20332B]">{j.title}</p>
                  <button
                    type="button"
                    onClick={() => deleteJournalEntry(j.id)}
                    className="p-1 text-[#527D69] hover:text-red-600 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-xs text-[#527D69] leading-relaxed">{j.content}</p>
              </Card>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'resources' && (
        <div className="space-y-3">
          {selectedResource ? (
            <Card className="space-y-3">
              <button
                type="button"
                onClick={() => setSelectedResource(null)}
                className="text-xs font-semibold text-[#355C50] cursor-pointer"
              >
                ← Back to Library
              </button>
              <p className="text-[11px] font-medium text-[#527D69]">
                {selectedResource.group} · {selectedResource.category}
              </p>
              <h2 className="text-base font-semibold text-[#20332B]">{selectedResource.title}</h2>
              <p className="text-xs text-[#527D69] leading-relaxed">{selectedResource.description}</p>
              <p className="text-[11px] text-[#527D69] bg-[#FAF9F6] p-2.5 rounded-xl border border-[#E5EFE8]">
                Educational resource provided by {selectedResource.organization}. External organization—not a service of Healing Movement.
              </p>
              <a
                href={selectedResource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-11 rounded-xl bg-[#355C50] text-[#FAF9F6] text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                <span>Open External Resource</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </Card>
          ) : (
            <>
              <div className="relative">
                <Search className="w-4 h-4 text-[#527D69] absolute left-3 top-3" />
                <input
                  type="text"
                  value={resSearch}
                  onChange={(e) => setResSearch(e.target.value)}
                  placeholder="Search mental & physical health resources..."
                  className="w-full h-10 pl-9 pr-3 rounded-xl bg-white border border-[#E5EFE8] text-xs"
                />
              </div>

              <div className="flex gap-1.5">
                {(['All', 'Mental Health', 'Physical Health'] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setResGroup(g)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer ${
                      resGroup === g ? 'bg-[#355C50] text-[#FAF9F6]' : 'bg-white border border-[#E5EFE8] text-[#527D69]'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>

              <div className="space-y-2">
                {filteredResources.map((r) => (
                  <Card key={r.id} className="p-0 overflow-hidden">
                    <div className="flex items-center justify-between gap-2 p-3.5">
                      <button
                        type="button"
                        onClick={() => setSelectedResource(r)}
                        className="flex-1 text-left cursor-pointer min-w-0"
                      >
                        <p className="text-[10px] font-medium text-[#527D69]">{r.category}</p>
                        <p className="text-xs font-semibold text-[#20332B] mt-0.5">{r.title}</p>
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleFavoriteResource(r.id)}
                        aria-label="Toggle favorite resource"
                        className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#F4F7F5] shrink-0 cursor-pointer"
                      >
                        <Heart
                          className={`w-4 h-4 ${
                            favoriteResources.includes(r.id) ? 'fill-[#355C50] text-[#355C50]' : 'text-[#527D69]'
                          }`}
                        />
                      </button>
                    </div>
                  </Card>
                ))}
              </div>
            </>
          )}
        </div>
      )}
      </div>
    </div>
  );
};
