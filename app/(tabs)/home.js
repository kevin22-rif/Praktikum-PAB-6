import {
  Heading,
  FlatList,
  Box,
} from "@gluestack-ui/themed";
import { Categories, Header, NewsItem } from "../../components";
import { useState, useEffect } from "react";
import { XMLParser } from "fast-xml-parser";

const Home = () => {
  const [news, setNews] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const fetchNews = async () => {
    try {
      const response = await fetch("https://www.cnnindonesia.com/rss");
      const textData = await response.text(); // ✅ ambil XML mentah
      const parser = new XMLParser({ 
        ignoreAttributes: false,
        attributeNamePrefix: "@_",
      });
      const json = parser.parse(textData);

      const items = json?.rss?.channel?.item || [];

      const parsedNews = items.map((item) => {
        // 🔍 ambil gambar dari <media:content> jika ada
        let thumbnail =
          item["media:content"]?.["@_url"] ||
          item["media:thumbnail"]?.["@_url"] ||
          null;

        // 🧠 jika tidak ada, cari <img src="..."> di dalam description
        if (!thumbnail && item.description) {
          const match = item.description.match(/<img.*?src="(.*?)"/);
          if (match && match[1]) {
            thumbnail = match[1];
          }
        }

        // 🖼️ fallback placeholder
        if (!thumbnail) {
          thumbnail = "https://via.placeholder.com/640x360.png?text=No+Image";
        }

        // 🧹 hapus tag HTML dari deskripsi
        const cleanDescription = item.description
          ? item.description.replace(/<[^>]*>?/gm, "")
          : "";

        return {
          link: item.link,
          title: item.title,
          pubDate: item.pubDate,
          description: cleanDescription,
          thumbnail,
        };
      });

      setNews(parsedNews);
    } catch (error) {
      console.error("Gagal ambil berita CNN:", error);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchNews();
    setRefreshing(false);
  };

  const renderitem = ({ item }) => <NewsItem item={item} />;

  return (
    <>
      <Header title={"News"} /> {/* <<< PERUBAHAN HANYA DISINI */}
      <Box py={"$4"} bg={"$red700"}>
        <Heading ml={"$4"} lineHeight={"$lg"} mb={"$4"} color="$white">
          CNN Indonesia Berita Terbaru, Terkini Indonesia dan Dunia
        </Heading>
        <Categories onChange={() => {}} />
      </Box>

      <FlatList
        data={news}
        renderItem={renderitem}
        keyExtractor={(item) => item.link}
        showsVerticalScrollIndicator={false}
        onRefresh={onRefresh}
        refreshing={refreshing}
      />
    </>
  );
};

export default Home;