//MUI
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import CloudIcon from "@mui/icons-material/Cloud";
import Button from "@mui/material/Button";
// react
import { useEffect, useState } from "react";

// Library
import axios from "axios";
import moment from "moment";
import "moment/dist/locale/ar";
import { useTranslation } from "react-i18next";

export default function SimpleContainer() {
  const { t, i18n } = useTranslation();

  // state
  const [locale, setLocale] = useState("ar");
  const [dateAndTime, setDateAndTime] = useState("");
  const [weather, setWeather] = useState({
    number: null,
    description: "",
    min: null,
    max: null,
    city: "",
    icon: null,
  });

  // Event Handler
  function handlelangClick() {
    if (locale === "en") {
      setLocale("ar");
      i18n.changeLanguage("ar");
      moment.locale("ar");
    } else if (locale === "ar") {
      setLocale("en");
      i18n.changeLanguage("en");
      moment.locale("en");
    }
    setDateAndTime(moment().format("MMMM Do YYYY, h:mm a"));
  }
  const direction = locale === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    i18n.changeLanguage("ar");
  }, []);

  let cancelAxios = null;
  useEffect(() => {
    setDateAndTime(moment().format("MMMM Do YYYY, h:mm a"));
    axios
      .get(
        "https://api.openweathermap.org/data/2.5/weather?lat=30.06263&lon=31.24967&appid=fc58b430519c77449aefae24fb7930ef",
        {
          cancelToken: new axios.CancelToken((c) => {
            cancelAxios = c;
          }),
        }
      )
      .then(function (res) {
        // handle success
        const responseTemp = Math.round(res.data.main.temp - 272.15);
        const min = Math.round(res.data.main.temp_min - 272.15);
        const max = Math.round(res.data.main.temp_max - 272.15);
        const description = res.data.weather[0].description;
        const city = res.data.name;
        const icon = res.data.weather[0].icon;
        setWeather({
          number: responseTemp,
          min: min,
          max: max,
          description: description,
          city: city,
          icon: icon,
        });
      })
      .catch(function (error) {
        // handle error
        console.log(error);
      });
    return () => {
      console.log("cancling");
      cancelAxios();
    };
  }, []);

  return (
    <Container maxWidth="sm">
      {/* CONTENT CONTAINER */}
      <div className="ContentContainer">
        {/* CARD */}
        <div dir={direction} className="MainCard">
          {/* CONTENT */}
          <div>
            {/* CITY & TIME */}
            <div className="cardHeader" dir={direction}>
              <Typography
                variant="h2"
                sx={{
                  marginRight: "20px",
                  fontWeight: "600",
                }}
              >
                {t(weather.city)}
              </Typography>

              <Typography variant="h5" sx={{ marginRight: "20px" }}>
                {dateAndTime}
              </Typography>
            </div>
            {/* == CITY & TIME == */}

            <hr />

            {/* CONTAINER OF DEGREE + CLOUD ICON */}
            <section className="cardContentRight">
              {/* DEGREE & DESCRIPTION */}
              <div>
                {/* TEMP */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Typography variant="h1" sx={{ textAlign: "right" }}>
                    {weather.number}
                  </Typography>
                  {/* TODO: TEMP IMAGE */}
                  <img
                    src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
                  />
                </div>
                {/*== TEMP ==*/}

                <Typography variant="h6">{t(weather.description)}</Typography>

                {/* MIN & MAX */}
                <div className="ContentRightDegree">
                  <h5>
                    {t("min")}: {weather.min}
                  </h5>
                  <h5>|</h5>
                  <h5>
                    {t("max")}: {weather.max}
                  </h5>
                </div>
              </div>
              {/*== DEGREE & DESCRIPTION ==*/}

              {/* <img
                style={{
                  fontSize: "200px",
                }}
                src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
              /> */}

              <CloudIcon
                sx={{
                  fontSize: "200px",
                  color: "white",
                }}
              />
            </section>
            {/*= CONTAINER OF DEGREE + CLOUD ICON ==*/}
          </div>
          {/* == CONTENT == */}
        </div>
        {/*== CARD ==*/}

        {/* TRANSLATION CONTAINER */}
        <div className="btnTranslate" dir={direction}>
          <Button
            sx={{ color: "white" }}
            variant="text"
            onClick={handlelangClick}
          >
            {locale == "en" ? "Arabic" : "إنجليزي"}
          </Button>
        </div>
        {/*== TRANSLATION CONTAINER ==*/}
      </div>
      {/*== CONTENT CONTAINER ==*/}
    </Container>
  );
}
