import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { articleService } from "../lib/articleService";

const Browse = () => {
  const location = useLocation();

  const [selectedEra, setSelectedEra] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [allArticles, setAllArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadArticles = async () => {
      const articles = await articleService.getAllArticles();
      setAllArticles(articles);
      setLoading(false);
    };
  });
  return <div>Browse</div>;
};

export default Browse;
