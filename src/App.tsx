import React, { useState, useEffect } from "react";
import { AnimatePresence } from "motion/react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import MobileNav from "./components/MobileNav";
import WelcomeView from "./components/WelcomeView";
import FeedView from "./components/FeedView";
import ConfessView from "./components/ConfessView";
import TrendingView from "./components/TrendingView";
import ConfessionDetailModal from "./components/ConfessionDetailModal";
import PolicyModal from "./components/PolicyModals";
import { Confession } from "./types";

export default function App() {
  const [currentTab, setTab] = useState<string>("welcome");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [confessions, setConfessions] = useState<Confession[]>([]);
  const [stats, setStats] = useState<any>(null);
  
  // Interactive Overlays
  const [selectedConfession, setSelectedConfession] = useState<Confession | null>(null);
  const [activePolicyModal, setActivePolicyModal] = useState<"guidelines" | "safety" | null>(null);

  // Load live data from the Full-Stack Express Server
  const fetchConfessions = async () => {
    try {
      // Fetch with draft flagged ones enabled for local display
      const response = await fetch("/api/confessions?showFlagged=true");
      if (response.ok) {
        const data = await response.json();
        setConfessions(data);
      }
    } catch (e) {
      console.error("Failed to load confessions:", e);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await fetch("/api/stats");
      if (response.ok) {
        const data = await response.json();
        setStats(data);
      }
    } catch (e) {
      console.error("Failed to load live stats:", e);
    }
  };

  useEffect(() => {
    fetchConfessions();
    fetchStats();
  }, []);

  // Sync details modal if the active confession gets updated (e.g. liked or comment added)
  useEffect(() => {
    if (selectedConfession) {
      const updated = confessions.find((c) => c.id === selectedConfession.id);
      if (updated) {
        setSelectedConfession(updated);
      }
    }
  }, [confessions, selectedConfession?.id]);

  // Handle Increments Liked Tally on Server
  const handleLike = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // prevent opening detailed modal
    try {
      const response = await fetch(`/api/confessions/${id}/like`, { method: "POST" });
      if (response.ok) {
        const data = await response.json();
        setConfessions((prev) =>
          prev.map((item) => (item.id === id ? { ...item, likes: data.likes } : item))
        );
      }
    } catch (e) {
      console.error("Failed to increment likes:", e);
    }
  };

  // Handle Marking Relatable Status
  const handleRelatable = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const response = await fetch(`/api/confessions/${id}/relatable`, { method: "POST" });
      if (response.ok) {
        const data = await response.json();
        setConfessions((prev) =>
          prev.map((item) =>
            item.id === id ? { ...item, relatableCount: data.relatableCount } : item
          )
        );
      }
    } catch (e) {
      console.error("Failed to flag relatable status:", e);
    }
  };

  // Handle Dispatching Community Comments
  const handlePostComment = async (id: string, text: string): Promise<boolean> => {
    try {
      const response = await fetch(`/api/confessions/${id}/comment`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      if (response.ok) {
        // Reload all data
        await fetchConfessions();
        return true;
      }
    } catch (e) {
      console.error("Failed to submit comment:", e);
    }
    return false;
  };

  // Handle Dispatching New Confession
  const handlePostConfession = async (
    text: string,
    vibe: string
  ): Promise<{ success: boolean; confession?: Confession; moderated?: boolean; reason?: string }> => {
    try {
      const response = await fetch("/api/confessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, vibe }),
      });
      if (response.ok) {
        const data = await response.json();
        // Update local list
        await fetchConfessions();
        await fetchStats();
        return {
          success: true,
          confession: data.confession,
          moderated: data.moderated,
          reason: data.reason,
        };
      }
    } catch (e) {
      console.error("Failed to submit confession:", e);
    }
    return { success: false };
  };

  return (
    <div className="min-h-screen bg-[#051424] text-[#d4e4fa] relative flex flex-col shimmer-bg">
      {/* Background Gradients */}
      <div className="fixed top-0 left-0 w-full h-[500px] bg-gradient-to-b from-[#122131]/20 to-transparent pointer-events-none z-0"></div>

      <Header
        currentTab={currentTab}
        setTab={setTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Main content viewport space */}
      <main className="flex-1 pt-20 pb-20 md:pb-6 relative z-10">
        <AnimatePresence mode="wait">
          {currentTab === "welcome" && (
            <WelcomeView
              key="welcome"
              onViewFeed={() => setTab("feed")}
              onPostWhisper={() => setTab("confess")}
              trendingWhispers={confessions}
              onLike={handleLike}
              onSelectConfession={setSelectedConfession}
            />
          )}

          {currentTab === "feed" && (
            <FeedView
              key="feed"
              confessions={confessions}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onLike={handleLike}
              onRelatable={handleRelatable}
              onSelectConfession={setSelectedConfession}
              onNavigateToConfess={() => setTab("confess")}
              onViewFlagged={false}
            />
          )}

          {currentTab === "trending" && (
            <TrendingView
              key="trending"
              confessions={confessions}
              onLike={handleLike}
              onSelectConfession={setSelectedConfession}
              apiStats={stats}
              refetchStats={fetchStats}
            />
          )}

          {currentTab === "confess" && (
            <ConfessView
              key="confess"
              onSubmit={handlePostConfession}
              onNavigateToFeed={() => setTab("feed")}
            />
          )}
        </AnimatePresence>
      </main>

      {/* Interactive Floating Details Drawer / Modal */}
      <AnimatePresence>
        {selectedConfession && (
          <ConfessionDetailModal
            confession={selectedConfession}
            onClose={() => setSelectedConfession(null)}
            onLike={handleLike}
            onPostComment={handlePostComment}
          />
        )}

        {activePolicyModal && (
          <PolicyModal
            type={activePolicyModal}
            onClose={() => setActivePolicyModal(null)}
          />
        )}
      </AnimatePresence>

      <Footer
        onOpenGuidelines={() => setActivePolicyModal("guidelines")}
        onOpenSafety={() => setActivePolicyModal("safety")}
      />

      {/* Sticky Bottom Tab bar for touch screen device models */}
      <MobileNav currentTab={currentTab} setTab={setTab} />
    </div>
  );
}
