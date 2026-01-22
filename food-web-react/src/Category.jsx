import { TiThSmallOutline } from "react-icons/ti";
import { MdOutlineFreeBreakfast, MdOutlineFoodBank } from "react-icons/md";
import { TbSoup } from "react-icons/tb";
import { CiBowlNoodles } from "react-icons/ci";
import { GiFullPizza, GiHamburger } from "react-icons/gi";

export const Categories = [
  {
    id: 1,
    name: "All",
    icon: <TiThSmallOutline className="w-[90px] h-[90px] text-green-600" />,
  },
  {
    id: 2,
    name: "Breakfast",
    icon: <MdOutlineFreeBreakfast className="w-[90px] h-[90px] text-green-600" />,
  },
  {
    id: 3,
    name: "soups",
    icon: <TbSoup className="w-[90px] h-[90px] text-green-600" />,
  },
  {
    id: 4,
    name: "pasta",
    icon: <CiBowlNoodles className="w-[90px] h-[90px] text-green-600" />,
  },
  {
    id: 5,
    name: "main_course",
    icon: <MdOutlineFoodBank className="w-[90px] h-[90px] text-green-600" />,
  },
  {
    id: 6,
    name: "pizza",
    icon: <GiFullPizza className="w-[90px] h-[90px] text-green-600" />,
  },
  {
    id: 7,
    name: "burger",
    icon: <GiHamburger className="w-[90px] h-[90px] text-green-600" />,
  },
];
