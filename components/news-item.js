import { Link } from "expo-router";
import { TouchableOpacity } from "react-native";
import { Box, Image, Text, Heading } from "@gluestack-ui/themed";
import { memo } from "react";
import { format } from "date-fns";
import { id } from "date-fns/locale";

const NewsItem = ({ item }) => {
  // Pastikan data aman
  const safeDescription =
    item.description?.replace(/<[^>]*>?/gm, "") || "Tidak ada deskripsi.";

  const newsItem = {
    link: item.link,
    title: item.title || "Tanpa Judul",
    date: item.pubDate || "",
    desc: safeDescription,
    image:
      item.thumbnail && item.thumbnail !== ""
        ? item.thumbnail
        : "https://via.placeholder.com/640x360.png?text=No+Image",
  };

  return (
    <Link href={{ pathname: "/news-detail", params: newsItem }} asChild>
      <TouchableOpacity activeOpacity={0.5}>
        {/* NOTE: removed flex={1} from the root Box to avoid items filling entire screen */}
        <Box
          p="$4"
          borderBottomColor="$coolGray300"
          borderBottomWidth={1}
          flexDirection="row"
          alignItems="center"
        >
          {/* BAGIAN GAMBAR: berikan ukuran tetap agar tidak mengambil seluruh tinggi */}
          <Box width="$24" height="$24" mr="$4" justifyContent="center" alignItems="center">
            <Image
              source={{ uri: newsItem.image }}
              w="$full"
              h="$full"
              alt="Thumbnail Berita"
              role="img"
              resizeMode="cover"
              borderRadius="$md"
            />
          </Box>

          {/* BAGIAN TEKS: biarkan mengambil sisa ruang */}
          <Box flex={1}>
            <Text fontSize="$sm" color="$coolGray500" mb="$1">
              {newsItem.date
                ? format(new Date(newsItem.date), "dd MMMM yyyy", { locale: id })
                : ""}
            </Text>
            <Heading lineHeight="$md" fontSize="$md" numberOfLines={2}>
              {newsItem.title}
            </Heading>
            <Text mt="$1" fontSize="$sm" color="$coolGray600" numberOfLines={3}>
              {newsItem.desc}
            </Text>
          </Box>
        </Box>
      </TouchableOpacity>
    </Link>
  );
};

export default memo(NewsItem);
