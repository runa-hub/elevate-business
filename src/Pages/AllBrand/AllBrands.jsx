import React from "react";
import Marquee from "react-fast-marquee";

const AllBrands = () => {
  return (
    <div>
      <div className="flex items-start">
        <p className="btn btn-outline bg-black border-blue-500 text-white hover:bg-blue-600 hover:text-white">
          All Brands
        </p>
        <Marquee>
          <p className="btn btn-outline bg-black border-blue-500 text-white hover:bg-blue-600 hover:text-white">
            The smartphone industry is dominated by several leading brands.
            Apple is known for its sleek design, premium iPhones, and iOS
            ecosystem. Samsung leads the Android world with innovation like
            foldable phones and vibrant displays. Xiaomi has built a strong fan
            base with high-performance devices at affordable prices. Oppo
            focuses on camera technology and stylish designs. Vivo emphasizes
            photography and sleek build quality. OnePlus is recognized for
            offering flagship-level specs and OxygenOS performance. Realme
            delivers value-for-money smartphones popular among young users.
            Huawei gained fame for its camera innovations and 5G tech. Motorola
            continues its legacy with modern smartphones under Lenovo. Nokia has
            reinvented itself with sturdy Android phones. Google Pixel is
            admired for its clean Android experience and AI-powered cameras.
            Infinix and Tecno dominate budget markets, offering stylish,
            feature-rich phones. Sony Xperia remains popular for multimedia and
            camera precision. Asus appeals to gamers with its ROG Phone series.
            LG may have exited the smartphone market but left a strong design
            legacy. ZTE and Lenovo continue to release reliable Android
            smartphones across markets.
          </p>
        </Marquee>
      </div>
    </div>
  );
};

export default AllBrands;
