import { ScrollView } from "@gluestack-ui/themed";
import { useState } from "react";
import CategoryButton from "./category-button";

const mockCategories = [
  { name: "terbaru" },
  { name: "nasional" },
  { name: "internasional" },
  { name: "ekonomi" },
  { name: "olahraga" },
  { name: "teknologi" },
  { name: "hiburan" },
];

const Categories = ({ onChange }) => {
  const [activeCategory, setActiveCategory] = useState(0);

  const categoryButtonHandler = (index) => {
    setActiveCategory(index);
    onChange(mockCategories[index].name);
  };


  return (
    <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
      {mockCategories.map((category, index) => {
        return (
          <CategoryButton
            title={category.name}
            isFirst={index == 0 ? true : false}
            isActive={index == activeCategory ? true : false}
            onPress={() => categoryButtonHandler(index)}
            key={index}
          />
        );
      })}
    </ScrollView>
  );
};

export default Categories;