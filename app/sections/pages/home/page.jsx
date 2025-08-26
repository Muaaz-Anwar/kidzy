"use client";
import Header from "../../Header";
import Footer from "../../Footer";
import * as React from "react";
import { Button } from "@/components/ui/button";
import Autoplay from "embla-carousel-autoplay";
import {
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
function Home() {
  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true })
  );
  return (
    <>
      <Header />
      {/* start carousel  */}
      <div className="w-[100vw] flex justify-center items-center relative">
        <Carousel
          plugins={[plugin.current]}
          className="w-full"
          onMouseEnter={plugin.current.stop}
          onMouseLeave={plugin.current.reset}
        >
          <CarouselContent>
            {Array.from({ length: 5 }).map((_, index) => (
              <CarouselItem key={index} className="basis-full ">
                <div className="m-0 ">
                  <Card className="p-0 m-0 bg-black border-0 rounded-none ">
                    <CardContent
                      className="flex items-center min-h-[400px] max-sm:h-[550px] sm:h-[500px] md:h-[600px] lg:h-[700px]
                  bg-cover bg-center"
                      style={{
                        backgroundImage: `url(/wallpaper.jpg)`,
                        backgroundSize: "cover",
                      }}
                    >
                      <div
                        className="card ms-4 sm:ms-10 md:ms-20 lg:ms-30 
                  w-full max-w-[90%] sm:max-w-[400px] md:max-w-[620px] 
                  gap-4 sm:gap-6 md:gap-10"
                      >
                        <div className="logo">
                          <img
                            src="/image.png"
                            width={200}
                            className="max-sm:w-[120px]"
                            alt=""
                          />
                        </div>
                        <div
                          className="heading leading-tight sm:leading-snug md:leading-[3rem] lg:leading-[3.5rem]
                    text-[28px] max-sm:text-[26px] md:text-[42px] lg:text-[50px]
                    font-extrabold text-white "
                        >
                          Race to win with <br /> all new vintage <br />
                          car set
                        </div>
                        <div className="paragraph text-[24px] max-sm:text-[20px] my-8 text-white">
                          When kids play with Hot Wheels, every attempt teaches
                          them to take on challenges, develop problem-solving
                          skills, and cultivate a growth mindset.
                        </div>
                        <Button className="w-[207px] max-sm:w-[157px] max-sm:h-[45px] h-[52px] rounded-[70px] outline-[#FF8A004D] outline-6 outline-solid text-[14px] bg-linear-to-b from-[#FF9900] to-[#ff4d00]">
                          <span className="text-[20px] max-sm:text-[17px] me-2">
                            Buy Now
                          </span>
                          <img src="/right.png" width={16} height={13} alt="" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Position prev/next buttons at 5vw from edges */}
          <CarouselPrevious className="previous_button absolute left-[2.5vw] w-[59px] h-[59px] max-sm:w-[32px] max-sm:h-[32px] top-1/2 -translate-y-1/2 bg-[#605569] border-[#605569] md:h-[46px] md:w-[46px]" />
          <CarouselNext className="next_button absolute right-[2.5vw] w-[59px] h-[59px] max-sm:w-[32px] max-sm:h-[32px] md:h-[46px] md:w-[46px] top-1/2 -translate-y-1/2 bg-[#605569] border-[#605569]" />
        </Carousel>
      </div>
      {/* end carousel  */}

      {/* start card  */}
      <div className="flex flex-row items-center justify-center w-screen gap-8 my-22 max-sm:flex-col">
        <div className="basis-1/3 text-center w-[570px] max-sm:w-[320px]">
          <div
            className="flex justify-center bg-[#06AED4] items-center rounded-3xl relative max-sm:w-[320px] max-sm:h-[220px] lg:h-[285px]"
            // style={{ height: "269px" }}
          >
            <span className="relative left-8 text-left text-white max-sm:left-[20px]">
              <span className="text-[35px] font-[400] max-sm:text-[20px] ">
                Shop For
              </span>{" "}
              <span className="text-[70px] font-[700] max-sm:text-[40px]">
                Boys
              </span>
            </span>
            <img
              src="/boytoy.png"
              className="relative bottom-6 right-0 max-sm:w-[230px] lg:bottom-4 max-sm:right-6"
              width={270}
              alt=""
            />
          </div>
        </div>
        <div className="basis-1/3 text-center w-[570px] max-sm:w-[320px]">
          <div className="flex justify-center bg-[#D50075] items-center w-lg rounded-3xl relative max-sm:w-[320px] max-sm:h-[220px] lg:h-[285px]">
            <span className="relative left-8 text-left text-white max-sm:left-[20px]">
              <span className="text-[35px] font-[400] max-sm:text-[20px]">
                Shop For{" "}
              </span>
              <span className="text-[70px] font-[700] max-sm:text-[40px]">
                Girls
              </span>
            </span>
            <img
              src="/barbie.png"
              className="relative bottom-6 right-0 max-sm:w-[160px] max-sm:bottom-[8px] max-sm:right-3 lg:bottom-6 lg:w-[226px]"
              width={226}
              alt=""
            />
          </div>
        </div>
      </div>
      {/* end card  */}

      {/* start categories  */}

      <div className="flex items-center justify-center w-screen max-sm:px-2">
        <div className="w-[1170px] flex justify-between items-center px-15 max-sm:flex-col max-sm:p-0 max-sm:items-start">
          <div className="heading font-extrabold text-[44px] text-[#FF5C00]">
            <img src="/cat.png" width={220} alt="" />
          </div>
          <div className="flex gap-5 w-[240px] justify-end items-center max-sm:justify-start max-sm:items-start max-sm:my-2">
            <div className="text text-[16px] font-[700] pt-1"> View All</div>
            <div className="flex items-center justify-between w-20 arrows">
              <div className="left w-[30px] h-[30px]">
                <img src="/vector.png" alt="" />
              </div>
              <div className="right w-[35px] h-[35px]">
                <img src="/arrow-right.png" alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* cateogry cards start */}

      <div className="flex items-center justify-center w-screen my-5 max-sm:mx-2">
        <div className="flex items-center justify-between w-screen gap-3 my-2 px-15 max-sm:flex-col max-sm:items-start max-sm:p-0">
          <div
            className="w-[270px] max-sm:w-[300px] bg-[#EAE4E9] flex justify-center items-center py-5 pt-10 rounded-[20px] relative"
            style={{ height: "129px" }}
          >
            <div className="text block text-[20px] font-[500] left-5 top-[20%] absolute w-20 leading-6 ">
              Action Figures{" "}
              <img
                src="/right-arrow.png"
                className="mt-6 ms-1"
                width={14}
                height={14}
                alt=""
              />
            </div>
            <div className="img absolute top-[-40px] right-[-30px] max-sm:right-0">
              <img src="/toy.png" width={197} alt="" />
            </div>
          </div>

          <div
            className="w-[270px] max-sm:w-[300px] bg-[#FFF1E6] flex justify-center items-center py-5 pt-10 rounded-[20px] relative"
            style={{ height: "129px" }}
          >
            <div className="text block text-[20px] font-[500] left-5 top-[20%] absolute w-20 leading-6 ">
              Art and Craft{" "}
              <img
                src="/right-arrow.png"
                className="mt-6 ms-1"
                width={14}
                height={14}
                alt=""
              />
            </div>
            <div className="img absolute top-[-40px] right-[-30px] max-sm:right-0">
              <img src="/pencil.png" width={177} alt="" />
            </div>
          </div>
          <div
            className="w-[270px] max-sm:w-[300px] bg-[#FDE2E4] flex justify-center items-center py-5 pt-10 rounded-[20px] relative"
            style={{ height: "129px" }}
          >
            <div className="text block text-[20px] font-[500] left-5 top-[20%] absolute w-30 leading-6">
              Bicycles & Scooters{" "}
              <img
                src="/right-arrow.png"
                className="mt-6 ms-1"
                width={14}
                height={14}
                alt=""
              />
            </div>
            <div className="img absolute bottom-[-20px] right-[-40px] max-sm:right-0">
              <img src="/cycle.png" width={197} alt="" />
            </div>
          </div>
          <div
            className="w-[270px] max-sm:w-[300px] bg-[#E2ECE9] flex justify-center items-center py-5 pt-10 rounded-[20px] relative"
            style={{ height: "129px" }}
          >
            <div className="text block text-[20px] font-[500] left-5 top-[20%] absolute w-20 leading-6 ">
              Cakes & Edibles{" "}
              <img
                src="/right-arrow.png"
                className="mt-6 ms-1"
                width={14}
                height={14}
                alt=""
              />
            </div>
            <div className="img absolute bottom-[-10px] right-[-30px] max-sm:right-0">
              <img src="/cake.png" width={197} alt="" />
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center w-screen my-5 max-sm:mx-2">
        <div className="flex items-center justify-between w-screen gap-3 my-2 px-15 max-sm:flex-col max-sm:items-start max-sm:p-0">
          <div
            className="w-[270px] max-sm:w-[300px] bg-[#FAD2E1] flex justify-center items-center py-5 pt-10 rounded-[20px] relative"
            style={{ height: "129px" }}
          >
            <div className="text block text-[20px] font-[500] left-5 top-[20%] absolute w-30 leading-6 ">
              Pre-school & Infants{" "}
              <img
                src="/right-arrow.png"
                className="mt-6 ms-1"
                width={14}
                height={14}
                alt=""
              />
            </div>
            <div className="img absolute bottom-[-0px] right-[-30px] max-sm:right-0">
              <img src="/blocks.png" width={177} alt="" />
            </div>
          </div>

          <div
            className="w-[270px] max-sm:w-[300px] bg-[#B2D9FD] flex justify-center items-center py-5 pt-10 rounded-[20px] relative"
            style={{ height: "129px" }}
          >
            <div className="text block text-[20px] font-[500] left-5 top-[20%] absolute w-20 leading-6 ">
              Education Toys{" "}
              <img
                src="/right-arrow.png"
                className="mt-6 ms-1"
                width={14}
                height={14}
                alt=""
              />
            </div>
            <div className="img absolute top-[-50px] right-[-10px] ">
              <img src="/education.png" width={177} alt="" />
            </div>
          </div>
          <div
            className="w-[270px] max-sm:w-[300px] bg-[#F0EFEB] flex justify-center items-center py-5 pt-10 rounded-[20px] relative"
            style={{ height: "129px" }}
          >
            <div className="text block text-[20px] font-[500] left-5 top-[20%] absolute w-20 leading-6 ">
              Electric Cars{" "}
              <img
                src="/right-arrow.png"
                className="mt-6 ms-1"
                width={14}
                height={14}
                alt=""
              />
            </div>
            <div className="img absolute bottom-[-10px] right-[-20px] ">
              <img src="/car.png" width={187} alt="" />
            </div>
          </div>
          <div
            className="w-[270px] max-sm:w-[300px] bg-[#DFE7FD] flex justify-center items-center py-5 pt-10 rounded-[20px] relative"
            style={{ height: "129px" }}
          >
            <div className="text block text-[20px] font-[500] left-5 top-[20%] absolute w-20 leading-6 ">
              Group Games{" "}
              <img
                src="/right-arrow.png"
                className="mt-6 ms-1"
                width={14}
                height={14}
                alt=""
              />
            </div>
            <div className="img absolute bottom-[-15px] right-[-20px] ">
              <img src="/cal.png" width={197} alt="" />
            </div>
          </div>
        </div>
      </div>

      {/* cateogry cards end */}
      {/* end categories  */}

      <div
        className="relative w-screen my-17 h-[600px] max-sm:h-[400px]"
        style={{
          backgroundImage: "url('/img.jpg')",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="overlay w-screen h-[600px] absolute top-0 left-0 bg-linear-to-r from-black/80 to-transparent max-sm:h-[400px]"></div>
        <div className="absolute top-[10%] left-[15%] p-20 w-140 max-sm:p-0 max-sm:py-5 max-sm:top-[20] max-sm:left-[10px] max-sm:w-screen">
          <div className="text-center w-[66px] h-[66px] bg-[#FF0000] flex justify-center items-center rounded-2xl mb-5 border-2 border-black">
            <img
              src="/lego.png"
              width={62}
              height={62}
              className="bg-white"
              alt=""
            />
          </div>

          <div className="text-[53px] text-white font-extrabold tracking-wider leading-14 max-sm:text-[30px] max-sm:leading-8 max-sm:w-[50%]">
            All new legos now available at Kidzy
          </div>
          <div className="buttons">
            <Button className="bg-[#FF9900] mt-8 me-1 w-[163px] h-12 rounded-4xl outline-[#ffae5156] outline-6 outline-solid text-[14px] max-sm:w-[130px]">
              Buy Now{" "}
              <svg
                clipRule="evenodd"
                fillRule="evenodd"
                fill="white"
                strokeLinejoin="round"
                strokeMiterlimit="2"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="m14.523 18.787s4.501-4.505 6.255-6.26c.146-.146.219-.338.219-.53s-.073-.383-.219-.53c-1.753-1.754-6.255-6.258-6.255-6.258-.144-.145-.334-.217-.524-.217-.193 0-.385.074-.532.221-.293.292-.295.766-.004 1.056l4.978 4.978h-14.692c-.414 0-.75.336-.75.75s.336.75.75.75h14.692l-4.979 4.979c-.289.289-.286.762.006 1.054.148.148.341.222.533.222.19 0 .378-.072.522-.215z"
                  fillRule="nonzero"
                />
              </svg>
            </Button>
            <Button className="ms-2 w-[189px] h-13 rounded-4xl border-white bg-transparent border-2 border-solid text-[16px] max-sm:w-[160px]">
              Explore All Brands{" "}
            </Button>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center">
        <div className="mx-4 max-sm:w-screen max-sm:mb-8">
          <div className="flex items-center justify-center w-screen max-sm:px-2">
            <div className="w-[1170px] flex justify-between items-center px-15 max-sm:flex-col max-sm:p-0 max-sm:items-start max-sm:mx-2">
              <div className="heading font-extrabold text-[44px] text-[#FF5C00]">
                <img src="/arrivals.png" width={220} alt="" />
              </div>
              <div className="flex gap-5 w-[240px] justify-end items-center max-sm:justify-start max-sm:items-start max-sm:my-2">
                <div className="text text-[16px] font-[700] pt-1">
                  {" "}
                  View All
                </div>
                <div className="flex items-center justify-between w-20 arrows">
                  <div className="left w-[30px] h-[30px]">
                    <img src="/vector.png" alt="" />
                  </div>
                  <div className="right w-[35px] h-[35px]">
                    <img src="/arrow-right.png" alt="" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* new arrivals cards start */}
          <div className="flex justify-center w-screen gap-4 my-4 px-15 max-sm:px-0">
            <div className="flex justify-center items-center w-[1040px] gap-5 max-sm:flex-col">
              <Card className="w-[270px] rounded-[20px] py-0 my-0 gap-0 max-sm:w-[280px]">
                <img
                  src="/dragon.jpg"
                  className="w-screen h-[325px] rounded-t-[20px] border-solid border-b-2"
                  alt=""
                />
                <CardHeader className="my-5">
                  <CardTitle className="text-[16px]">Fluffy Dino</CardTitle>
                  <CardDescription className="text-[20px] font-[600] text-black">
                    QAR 25
                  </CardDescription>
                </CardHeader>
                <CardFooter className="flex-col gap-2">
                  <Button
                    type="submit"
                    className="w-full h-11 mb-4 rounded-4xl mt-[-10px] bg-[#E9F6F9] text-[#0E7090]"
                  >
                    Add To Cart <img src="/cart.png" alt="" />
                  </Button>
                </CardFooter>
              </Card>
              <Card className="w-[270px] rounded-[20px] py-0 my-0 gap-0 max-sm:w-[280px]">
                <img
                  src="/dragon.jpg"
                  className="w-screen h-[325px] rounded-t-[20px] border-solid border-b-2"
                  alt=""
                />
                <CardHeader className="my-5">
                  <CardTitle className="text-[16px]">Fluffy Dino</CardTitle>
                  <CardDescription className="text-[20px] font-[600] text-black">
                    QAR 25
                  </CardDescription>
                </CardHeader>
                <CardFooter className="flex-col gap-2">
                  <Button
                    type="submit"
                    className="w-full h-11 mb-4 rounded-4xl mt-[-10px] bg-[#E9F6F9] text-[#0E7090]"
                  >
                    Add To Cart <img src="/cart.png" alt="" />
                  </Button>
                </CardFooter>
              </Card>
              <Card className="w-[270px] rounded-[20px] py-0 my-0 gap-0 max-sm:w-[280px]">
                <img
                  src="/dragon.jpg"
                  className="w-screen h-[325px] rounded-t-[20px] border-solid border-b-2"
                  alt=""
                />
                <CardHeader className="my-5">
                  <CardTitle className="text-[16px]">Fluffy Dino</CardTitle>
                  <CardDescription className="text-[20px] font-[600] text-black">
                    QAR 25
                  </CardDescription>
                </CardHeader>
                <CardFooter className="flex-col gap-2">
                  <Button
                    type="submit"
                    className="w-full h-11 mb-4 rounded-4xl mt-[-10px] bg-[#E9F6F9] text-[#0E7090]"
                  >
                    Add To Cart <img src="/cart.png" alt="" />
                  </Button>
                </CardFooter>
              </Card>
              <Card className="w-[270px] rounded-[20px] py-0 my-0 gap-0 max-sm:w-[280px]">
                <img
                  src="/dragon.jpg"
                  className="w-screen h-[325px] rounded-t-[20px] border-solid border-b-2"
                  alt=""
                />
                <CardHeader className="my-5">
                  <CardTitle className="text-[16px]">Fluffy Dino</CardTitle>
                  <CardDescription className="text-[20px] font-[600] text-black">
                    QAR 25
                  </CardDescription>
                </CardHeader>
                <CardFooter className="flex-col gap-2">
                  <Button
                    type="submit"
                    className="w-full h-11 mb-4 rounded-4xl mt-[-10px] bg-[#E9F6F9] text-[#0E7090]"
                  >
                    Add To Cart <img src="/cart.png" alt="" />
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </div>
        <div className="mb-8">
          <div className="flex items-center justify-center w-screen max-sm:px-4">
            <div className="w-[1170px] flex justify-between items-center px-15 max-sm:flex-col max-sm:p-0 max-sm:items-start max-sm:mx-6">
              <div className="heading font-extrabold text-[44px] text-[#FF5C00]">
                <img src="/selling.png" width={220} alt="" />
              </div>
              <div className="flex gap-5 w-[240px] justify-end items-center max-sm:justify-start max-sm:items-start max-sm:my-2">
                <div className="text text-[16px] font-[700] pt-1">
                  {" "}
                  View All
                </div>
                <div className="flex items-center justify-between w-20 arrows">
                  <div className="left w-[30px] h-[30px]">
                    <img src="/vector.png" alt="" />
                  </div>
                  <div className="right w-[35px] h-[35px]">
                    <img src="/arrow-right.png" alt="" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* new arrivals cards start */}
          <div className="flex justify-center w-screen gap-4 my-4 px-15 max-sm:px-0 max-sm:mx-4">
            <div className="flex justify-center items-center w-[1040px] gap-5 max-sm:flex-col">
              <Card className="w-[270px] rounded-[20px] py-0 my-0 gap-0 max-sm:w-[280px]">
                <img
                  src="/dragon.jpg"
                  className="w-screen h-[325px] rounded-t-[20px] border-solid border-b-2"
                  alt=""
                />
                <CardHeader className="my-5">
                  <CardTitle className="text-[16px]">Fluffy Dino</CardTitle>
                  <CardDescription className="text-[20px] font-[600] text-black">
                    QAR 25
                  </CardDescription>
                </CardHeader>
                <CardFooter className="flex-col gap-2">
                  <Button
                    type="submit"
                    className="w-full h-11 mb-4 rounded-4xl mt-[-10px] bg-[#E9F6F9] text-[#0E7090]"
                  >
                    Add To Cart <img src="/cart.png" alt="" />
                  </Button>
                </CardFooter>
              </Card>
              <Card className="w-[270px] rounded-[20px] py-0 my-0 gap-0 max-sm:w-[280px]">
                <img
                  src="/dragon.jpg"
                  className="w-screen h-[325px] rounded-t-[20px] border-solid border-b-2"
                  alt=""
                />
                <CardHeader className="my-5">
                  <CardTitle className="text-[16px]">Fluffy Dino</CardTitle>
                  <CardDescription className="text-[20px] font-[600] text-black">
                    QAR 25
                  </CardDescription>
                </CardHeader>
                <CardFooter className="flex-col gap-2">
                  <Button
                    type="submit"
                    className="w-full h-11 mb-4 rounded-4xl mt-[-10px] bg-[#E9F6F9] text-[#0E7090]"
                  >
                    Add To Cart <img src="/cart.png" alt="" />
                  </Button>
                </CardFooter>
              </Card>
              <Card className="w-[270px] rounded-[20px] py-0 my-0 gap-0 max-sm:w-[280px]">
                <img
                  src="/dragon.jpg"
                  className="w-screen h-[325px] rounded-t-[20px] border-solid border-b-2"
                  alt=""
                />
                <CardHeader className="my-5">
                  <CardTitle className="text-[16px]">Fluffy Dino</CardTitle>
                  <CardDescription className="text-[20px] font-[600] text-black">
                    QAR 25
                  </CardDescription>
                </CardHeader>
                <CardFooter className="flex-col gap-2">
                  <Button
                    type="submit"
                    className="w-full h-11 mb-4 rounded-4xl mt-[-10px] bg-[#E9F6F9] text-[#0E7090]"
                  >
                    Add To Cart <img src="/cart.png" alt="" />
                  </Button>
                </CardFooter>
              </Card>
              <Card className="w-[270px] rounded-[20px] py-0 my-0 gap-0 max-sm:w-[280px]">
                <img
                  src="/dragon.jpg"
                  className="w-screen h-[325px] rounded-t-[20px] border-solid border-b-2"
                  alt=""
                />
                <CardHeader className="my-5">
                  <CardTitle className="text-[16px]">Fluffy Dino</CardTitle>
                  <CardDescription className="text-[20px] font-[600] text-black">
                    QAR 25
                  </CardDescription>
                </CardHeader>
                <CardFooter className="flex-col gap-2">
                  <Button
                    type="submit"
                    className="w-full h-11 mb-4 rounded-4xl mt-[-10px] bg-[#E9F6F9] text-[#0E7090]"
                  >
                    Add To Cart <img src="/cart.png" alt="" />
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </div>
        <div className="mb-8">
          <div className="flex items-center justify-center w-screen max-sm:px-2">
            <div className="w-[1170px] flex justify-between items-center px-15 max-sm:flex-col max-sm:p-0 max-sm:items-start max-sm:mx-6">
              <div className="heading font-extrabold text-[44px] text-[#FF5C00]">
                <img src="/boys.png" width={220} alt="" />
              </div>
              <div className="flex gap-5 w-[240px] justify-end items-center max-sm:justify-start max-sm:items-start max-sm:my-2">
                <div className="text text-[16px] font-[700] pt-1">
                  {" "}
                  View All
                </div>
                <div className="flex items-center justify-between w-20 arrows">
                  <div className="left w-[30px] h-[30px]">
                    <img src="/vector.png" alt="" />
                  </div>
                  <div className="right w-[35px] h-[35px]">
                    <img src="/arrow-right.png" alt="" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* new arrivals cards start */}
          <div className="flex justify-center w-screen gap-4 my-4 px-15 max-sm:px-0 max-sm:mx-4">
            <div className="flex justify-center items-center w-[1040px] gap-5 max-sm:flex-col">
              <Card className="w-[270px] rounded-[20px] py-0 my-0 gap-0 max-sm:w-[280px]">
                <img
                  src="/dragon.jpg"
                  className="w-screen h-[325px] rounded-t-[20px] border-solid border-b-2"
                  alt=""
                />
                <CardHeader className="my-5">
                  <CardTitle className="text-[16px]">Fluffy Dino</CardTitle>
                  <CardDescription className="text-[20px] font-[600] text-black">
                    QAR 25
                  </CardDescription>
                </CardHeader>
                <CardFooter className="flex-col gap-2">
                  <Button
                    type="submit"
                    className="w-full h-11 mb-4 rounded-4xl mt-[-10px] bg-[#E9F6F9] text-[#0E7090]"
                  >
                    Add To Cart <img src="/cart.png" alt="" />
                  </Button>
                </CardFooter>
              </Card>
              <Card className="w-[270px] rounded-[20px] py-0 my-0 gap-0 max-sm:w-[280px]">
                <img
                  src="/dragon.jpg"
                  className="w-screen h-[325px] rounded-t-[20px] border-solid border-b-2"
                  alt=""
                />
                <CardHeader className="my-5">
                  <CardTitle className="text-[16px]">Fluffy Dino</CardTitle>
                  <CardDescription className="text-[20px] font-[600] text-black">
                    QAR 25
                  </CardDescription>
                </CardHeader>
                <CardFooter className="flex-col gap-2">
                  <Button
                    type="submit"
                    className="w-full h-11 mb-4 rounded-4xl mt-[-10px] bg-[#E9F6F9] text-[#0E7090]"
                  >
                    Add To Cart <img src="/cart.png" alt="" />
                  </Button>
                </CardFooter>
              </Card>
              <Card className="w-[270px] rounded-[20px] py-0 my-0 gap-0 max-sm:w-[280px]">
                <img
                  src="/dragon.jpg"
                  className="w-screen h-[325px] rounded-t-[20px] border-solid border-b-2"
                  alt=""
                />
                <CardHeader className="my-5">
                  <CardTitle className="text-[16px]">Fluffy Dino</CardTitle>
                  <CardDescription className="text-[20px] font-[600] text-black">
                    QAR 25
                  </CardDescription>
                </CardHeader>
                <CardFooter className="flex-col gap-2">
                  <Button
                    type="submit"
                    className="w-full h-11 mb-4 rounded-4xl mt-[-10px] bg-[#E9F6F9] text-[#0E7090]"
                  >
                    Add To Cart <img src="/cart.png" alt="" />
                  </Button>
                </CardFooter>
              </Card>
              <Card className="w-[270px] rounded-[20px] py-0 my-0 gap-0 max-sm:w-[280px]">
                <img
                  src="/dragon.jpg"
                  className="w-screen h-[325px] rounded-t-[20px] border-solid border-b-2"
                  alt=""
                />
                <CardHeader className="my-5">
                  <CardTitle className="text-[16px]">Fluffy Dino</CardTitle>
                  <CardDescription className="text-[20px] font-[600] text-black">
                    QAR 25
                  </CardDescription>
                </CardHeader>
                <CardFooter className="flex-col gap-2">
                  <Button
                    type="submit"
                    className="w-full h-11 mb-4 rounded-4xl mt-[-10px] bg-[#E9F6F9] text-[#0E7090]"
                  >
                    Add To Cart <img src="/cart.png" alt="" />
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </div>
        <div className="mb-8">
          <div className="flex items-center justify-center w-screen max-sm:px-2">
            <div className="w-[1170px] flex justify-between items-center px-15 max-sm:flex-col max-sm:p-0 max-sm:items-start max-sm:mx-6">
              <div className="heading font-extrabold text-[44px] text-[#FF5C00]">
                <img src="/for_girls.png" width={220} alt="" />
              </div>
              <div className="flex gap-5 w-[240px] justify-end items-center max-sm:justify-start max-sm:items-start max-sm:my-2">
                <div className="text text-[16px] font-[700] pt-1">
                  {" "}
                  View All
                </div>
                <div className="flex items-center justify-between w-20 arrows">
                  <div className="left w-[30px] h-[30px]">
                    <img src="/vector.png" alt="" />
                  </div>
                  <div className="right w-[35px] h-[35px]">
                    <img src="/arrow-right.png" alt="" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* new arrivals cards start */}
          <div className="flex justify-center w-screen gap-4 my-4 px-15 max-sm:px-0 max-sm:mx-4">
            <div className="flex justify-center items-center w-[1040px] gap-5 max-sm:flex-col">
              <Card className="w-[270px] rounded-[20px] py-0 my-0 gap-0 max-sm:w-[280px]">
                <img
                  src="/dragon.jpg"
                  className="w-screen h-[325px] rounded-t-[20px] border-solid border-b-2"
                  alt=""
                />
                <CardHeader className="my-5">
                  <CardTitle className="text-[16px]">Fluffy Dino</CardTitle>
                  <CardDescription className="text-[20px] font-[600] text-black">
                    QAR 25
                  </CardDescription>
                </CardHeader>
                <CardFooter className="flex-col gap-2">
                  <Button
                    type="submit"
                    className="w-full h-11 mb-4 rounded-4xl mt-[-10px] bg-[#E9F6F9] text-[#0E7090]"
                  >
                    Add To Cart <img src="/cart.png" alt="" />
                  </Button>
                </CardFooter>
              </Card>
              <Card className="w-[270px] rounded-[20px] py-0 my-0 gap-0 max-sm:w-[280px]">
                <img
                  src="/dragon.jpg"
                  className="w-screen h-[325px] rounded-t-[20px] border-solid border-b-2"
                  alt=""
                />
                <CardHeader className="my-5">
                  <CardTitle className="text-[16px]">Fluffy Dino</CardTitle>
                  <CardDescription className="text-[20px] font-[600] text-black">
                    QAR 25
                  </CardDescription>
                </CardHeader>
                <CardFooter className="flex-col gap-2">
                  <Button
                    type="submit"
                    className="w-full h-11 mb-4 rounded-4xl mt-[-10px] bg-[#E9F6F9] text-[#0E7090]"
                  >
                    Add To Cart <img src="/cart.png" alt="" />
                  </Button>
                </CardFooter>
              </Card>
              <Card className="w-[270px] rounded-[20px] py-0 my-0 gap-0 max-sm:w-[280px]">
                <img
                  src="/dragon.jpg"
                  className="w-screen h-[325px] rounded-t-[20px] border-solid border-b-2"
                  alt=""
                />
                <CardHeader className="my-5">
                  <CardTitle className="text-[16px]">Fluffy Dino</CardTitle>
                  <CardDescription className="text-[20px] font-[600] text-black">
                    QAR 25
                  </CardDescription>
                </CardHeader>
                <CardFooter className="flex-col gap-2">
                  <Button
                    type="submit"
                    className="w-full h-11 mb-4 rounded-4xl mt-[-10px] bg-[#E9F6F9] text-[#0E7090]"
                  >
                    Add To Cart <img src="/cart.png" alt="" />
                  </Button>
                </CardFooter>
              </Card>
              <Card className="w-[270px] rounded-[20px] py-0 my-0 gap-0 max-sm:w-[280px]">
                <img
                  src="/dragon.jpg"
                  className="w-screen h-[325px] rounded-t-[20px] border-solid border-b-2"
                  alt=""
                />
                <CardHeader className="my-5">
                  <CardTitle className="text-[16px]">Fluffy Dino</CardTitle>
                  <CardDescription className="text-[20px] font-[600] text-black">
                    QAR 25
                  </CardDescription>
                </CardHeader>
                <CardFooter className="flex-col gap-2">
                  <Button
                    type="submit"
                    className="w-full h-11 mb-4 rounded-4xl mt-[-10px] bg-[#E9F6F9] text-[#0E7090]"
                  >
                    Add To Cart <img src="/cart.png" alt="" />
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <div
        className="relative w-screen my-17 h-[550px] max-sm:h-[180px]"
        style={{
          backgroundImage: "url('/batmanbg.png')",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      ></div>

      <div className="flex flex-col items-center justify-center">
        <div className="mx-4 max-sm:w-screen max-sm:mb-8">
          <div className="flex items-center justify-center w-screen max-sm:px-2">
            <div className="flex items-center justify-between w-screen px-15 max-sm:flex-col max-sm:p-0 max-sm:items-start max-sm:mx-1">
              <div className="heading font-extrabold text-[44px] text-[#FF5C00]">
                <img src="/brands.png" width={220} alt="" />
              </div>
              <div className="flex gap-5 w-[240px] justify-end items-center max-sm:justify-start max-sm:items-start max-sm:my-2">
                <div className="text text-[16px] font-[700] pt-1">
                  {" "}
                  View All
                </div>
                <div className="flex items-center justify-between w-20 arrows">
                  <div className="left w-[30px] h-[30px]">
                    <img src="/vector.png" alt="" />
                  </div>
                  <div className="right w-[35px] h-[35px]">
                    <img src="/arrow-right.png" alt="" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* new arrivals cards start */}
          <div className="flex items-center justify-center w-screen">
            <div className="flex items-center justify-between px-15 max-sm:px-0">
              <div className="flex justify-between items-center w-[1040px] gap-[30px] mt-5 overflow-hidden max-sm:flex-col max-sm:w-screen">
                <div className="flex justify-center items-center rounded-[20px] w-[140px] h-[140px] bg-radial to-[#009FF1] from-[#C0ECFF]">
                  <img src="/funrise.png" width={92} alt="" />
                </div>
                <div className="flex justify-center items-center rounded-[20px] w-[140px] h-[140px] bg-black">
                  <img src="/huffy.png" width={82} alt="" />
                </div>
                <div className="flex justify-center items-center rounded-[20px] w-[140px] h-[140px] bg-[#CB0879]">
                  <img src="/barbie_logo.png" width={88} alt="" />
                </div>
                <div className="flex justify-center items-center rounded-[20px] w-[140px] h-[140px] bg-[#FA0000]">
                  <img src="/rstar.png" width={88} alt="" />
                </div>
                <div className="flex justify-center items-center rounded-[20px] w-[140px] h-[140px] bg-[#E4447D]">
                  <img src="/plum.png" width={75} alt="" />
                </div>
                <div className="flex justify-center items-center rounded-[20px] w-[140px] h-[140px] bg-[#8F00FF]">
                  <img
                    src="/t.png"
                    className="object-contain"
                    width={55}
                    alt=""
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center w-screen">
            <div className="flex items-center justify-between px-15 max-sm:px-0">
              <div className="flex justify-between items-center w-[1040px] gap-[30px] mt-5 overflow-hidden max-sm:flex-col max-sm:w-screen">
                <div className="flex justify-center items-center rounded-[20px] w-[140px] h-[140px] bg-[#FF0000]">
                  <img src="/fisher.png" width={112} alt="" />
                </div>
                <div className="flex justify-center items-center rounded-[20px] w-[140px] h-[140px] bg-[#DDDDDD]">
                  <img src="/cn.png" width={142} alt="" />
                </div>
                <div className="flex justify-center items-center rounded-[20px] w-[140px] h-[140px] bg-[#FF0000]">
                  <img src="/lego.png" width={118} alt="" />
                </div>
                <div className="flex justify-center items-center rounded-[20px] w-[140px] h-[140px] bg-black">
                  <img
                    src="/image.png"
                    width={148}
                    alt=""
                    className="rotate-[-.29rad]"
                  />
                </div>
                <div className="flex justify-center items-center rounded-[20px] w-[140px] h-[140px] bg-[#FFE500]">
                  <img src="/matt.png" width={125} alt="" />
                </div>
                <div className="flex justify-center items-center rounded-[20px] w-[140px] h-[140px] bg-[#101828]">
                  <img
                    src="/zuru.png"
                    className="object-contain"
                    width={145}
                    alt=""
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Home;
