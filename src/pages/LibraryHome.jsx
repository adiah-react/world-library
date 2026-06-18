import { motion } from "framer-motion";
import { Book, Compass, Crown, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ArticleCard from "../components/ArticleCard";
import { articleService } from "../lib/articleService";

const LibraryHome = () => {
  const [featuredArticles, setFeaturedArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadArticles = async () => {
      const allArticles = await articleService.getAllArticles();
      setFeaturedArticles(allArticles.slice(0, 3));
      setLoading(false);
    };
    loadArticles();
  }, []);

  const eras = [
    {
      id: "age-of-myths",
      name: "Age of Myths",
      icon: <Sparkles className="w-6 h-6" />,
      desc: "The dawn of creation and the time of gods.",
    },
    {
      id: "age-of-kingdoms",
      name: "Age of Kingdoms",
      icon: <Crown className="w-6 h-6" />,
      desc: "The rise and fall of the great empires.",
    },
    {
      id: "age-of-exploration",
      name: "Age of Exploration",
      icon: <Compass className="w-6 h-6" />,
      desc: "Charting the unknown and corrupted lands.",
    },
    {
      id: "modern-era",
      name: "Modern Era",
      icon: <Book className="w-6 h-6" />,
      desc: "The current age of industry and rebuilding,",
    },
  ];

  return (
    <div className="min-h-screen bg-archive-bg text-archive-text pb-20">
      {/* Hero Section */}
      <div className="relative overflow-hidden border-b border-archive-gold/20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-archive-burgundy/20 via-archive-bg to-archive-bg pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 relative z-10 text-center">
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
            }}
          >
            <h1 className="text-5xl md:text-7xl font-cinzel font-bold text-archive-gold mb-6 tracking-wide">
              Welcome to The Grand Archive
            </h1>
            <p className="text-xl md:text-2xl font-lora text-archive-text/80 max-w-3xl mx-auto mb-10 leading-relaxed">
              Step into the hallowed halls of Aethermere's greatest repository
              of knowledge. Here lies the history, lore, and untold stories of
              our world.
            </p>
            <Link
              to="/browse"
              className="inline-flex items-center justify-center px-8 py-4 border border-archive-gold text-archive-gold hover:bg-archive-gold hover:text-archive-bg transition-all duration-300 font-cinzel tracking-widest uppercase text-sm"
            >
              Enter the Stacks
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Eras Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-cinzel text-archive-text mb-4">
            Browse by Era
          </h2>
          <div className="w-24 h-px bg-archive-burgundy mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {eras.map((era, index) => (
            <motion.div
              key={era.id}
              initial={{
                opacity: 0,
                scale: 0.95,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
            >
              <Link
                to={`/browse?era=${era.id}`}
                className="block p-6 border border-archive-gold/20 bg-archive-darkbrown hover:border-archive-gold hover:bg-[#362921] transition-all duration-300 text-center h-full group"
              >
                <div className="text-archive-gold mb-4 flex justify-center group-hover:scale-110 transition-transform duration-300">
                  {era.icon}
                </div>
                <h3 className="font-cinzel text-lg text-archive-text mb-2">
                  {era.name}
                </h3>
                <p className="font-lora text-sm text-archive-text/60">
                  {era.desc}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Featured Additions */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-end mb-12 border-b border-archive-gold/20 pb-4">
          <div>
            <h2 className="text-3xl font-cinzel text-archive-text mb-2">
              Recent Acquisitions
            </h2>
            <p className="font-lora text-archive-text/60">
              The latest texts added to the Archive.
            </p>
          </div>
          <Link
            to="/browse"
            className="font-cinzel text-archive-gold hover:text-archive-text transition-colors text-sm uppercase tracking-wider"
          >
            View All
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-12 text-archive-gold font-cinzel animate-pulse">
            Consulting the archives...
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredArticles.map((article, index) => (
              <ArticleCard key={article.id} article={article} index={index} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default LibraryHome;
