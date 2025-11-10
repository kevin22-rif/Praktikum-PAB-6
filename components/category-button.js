import { Box, Text } from "@gluestack-ui/themed";
import { TouchableOpacity } from "react-native";

const CategoryButton = (props) => {
  return (
    <TouchableOpacity activeOpacity={0.75} onPress={props.onPress}>
      <Box
        bg={props.isActive ? "$yellow400" : "$white"}
        px="$4"
        py="$1"
        mr="$4"
        ml={props.isFirst ? "$4" : "0"}
        borderRadius="$full"
      >
        <Text
          color="$black"
          fontSize="$sm"
          fontWeight={props.isActive ? "$bold" : "$normal"}
        >
          {camelToFlat(props.title)}
        </Text>
      </Box>
    </TouchableOpacity>
  );
};

const camelToFlat = (camel) => {
  // ✅ Tambahkan pengecekan untuk mencegah error
  if (!camel || typeof camel !== 'string') {
    return '';
  }
  
  const camelCase = camel.replace(/([a-z])([A-Z])/g, "$1 $2").split(" ");
  let result = "";
  camelCase.forEach(
    (word) =>
      (result = result + word.charAt(0).toUpperCase() + word.slice(1) + " ")
  );
  return result.trim();
};

export default CategoryButton;