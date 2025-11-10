import {
  Box,
  Heading,
  Text,
  Image,
  Divider,
  ScrollView,
  Button,
  ButtonText,
} from "@gluestack-ui/themed";
import { Header } from "../components";
import { Link, useLocalSearchParams } from "expo-router";
import { format } from "date-fns";
import { id } from "date-fns/locale";

const NewsDetail = () => {
  const params = useLocalSearchParams();
  
  return (
    <>
      <Header title={"News"} withBack={true} />
      <ScrollView>
        <Image
          source={{ uri: params.image }}
          w={"$full"}
          h={"$48"}
          alt="News Image"
          role="img"
        />
        <Box p={"$4"}>
          <Text mb={"$1"}>
            {params.date ? format(new Date(params.date), "dd MMMM yyyy", { locale: id }) : ""}
          </Text>
          <Heading lineHeight={"$xl"} fontSize={"$2xl"}>
            {params.title || "Tanpa Judul"}
          </Heading>
          <Divider my={"$4"} />
          <Text mb={"$4"}>
            {params.desc || "Tidak ada deskripsi."}
          </Text>
          <Link
            href={{
              pathname: "/web",
              params: { link: params.link },
            }}
            asChild
          >
            <Button backgroundColor="$red700" borderRadius={"$full"}>
              <ButtonText>Read More</ButtonText>
            </Button>
          </Link>
        </Box>
      </ScrollView>
    </>
  );
};

export default NewsDetail;