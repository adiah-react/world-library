import { Card, CardContent, Chip, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { BookOpen, Feather, Monitor, Scroll } from "lucide-react";
import { Link } from "react-router-dom";

const getThemeIcon = (type) => {
  switch (type) {
    case "ancient-manuscript":
      return <Scroll className="w-4 h-4" />;
    case "classical-book":
      return <BookOpen className="w-4 h-4" />;
    case "chronicle":
      return <Feather className="w-4 h-4" />;
    case "modern-article":
      return <Monitor className="w-4 h-4" />;
    default:
      return <BookOpen className="w-4 h-4" />;
  }
};

const getThemeStyles = (type) => {
  switch (type) {
    case "ancient-manuscript":
      return "border-archive-gold/30 bg-archive-darkbrown hover:border-archive-gold";
    case "classical-book":
      return "border-archive-text/20 bg-[#231b15] hover:border-archive-text/50";
    case "chronicle":
      return "border-archive-burgundy/30 bg-[#2a1e1a] hover:border-archive-burgundy";
    case "modern-article":
      return "border-gray-600/30 bg-[#1e1e1e] hover:border-gray-400";
    default:
      return "border-archive-gold/20 bg-archive-darkbrown";
  }
};

const ArticleCard = ({ article, index }) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
      }}
      className="h-full"
    >
      <Link to={`/article/${article.id}`} className="block h-full">
        <Card
          className={`h-full !bg-transparent !shadow-none border transition-all duration-30 flex flex-col overflow-hidden ${getThemeStyles(article.documentType)}`}
          sx={{
            borderRadius: "8px",
          }}
        >
          {article.heroImage && (
            <div className="relative h-48 w-full shrink-0">
              <img
                src={article.heroImage}
                alt={article.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            </div>
          )}

          <CardContent className="p-6 flex flex-col flex-grow">
            <div className="flex justify-between items-start mb-4">
              <Chip
                label={article.era.replace(/-/g, " ")}
                size="small"
                className="!bg-archive-bg !text-archive-gold !font-cinzel !text-[10px] uppercase tracking-wider border !border-archive-gold/30"
              />
              <div
                className="text-archive-text/50 flex items-center gap-2"
                title={article.documentType.replace(/-/g, " ")}
              >
                {getThemeIcon(article.documentType)}
              </div>
            </div>

            <Typography
              variant="h5"
              component="h2"
              className="!font-cinzel !font-bold !text-archive-text !mb-2"
            >
              {article.title}
            </Typography>

            <Typography
              variant="caption"
              className="!font-lora !text-archive-gold/80 !mb-4 !block !italic"
            >
              By {article.author}
            </Typography>

            <Typography
              variant="body2"
              className="!font-lora !text-archive-text/70 !mb-6 flex-grow"
            >
              {article.excerpt}
            </Typography>

            <div className="flex items-center gap-2 mt-auto">
              <Chip
                label={article.category}
                size="small"
                className="!bg-archive-text/10 !text-archive-text/80 !font-lora !text-xs capitalize"
              />
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
};

export default ArticleCard;
