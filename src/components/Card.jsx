import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import CloudIcon from "@mui/icons-material/Cloud";
import Button from "@mui/material/Button";

export default function SimpleContainer() {
  return (
    <Container maxWidth="sm">
      {/* CONTENT CONTAINER */}
      <div className="ContentContainer">
        {/* CARD */}
        <div dir="rtl" className="MainCard">
          {/* CONTENT */}
          <div>
            {/* CITY & TIME */}
            <div className="cardHeader" dir="rtl">
              <Typography
                variant="h2"
                sx={{
                  marginRight: "20px",
                  fontWeight: "600",
                }}
              >
                الرياض
              </Typography>

              <Typography variant="h5" sx={{ marginRight: "20px" }}>
                الإثنين ١٠-١٠-٢٠٤٠
              </Typography>
            </div>
            {/* == CITY & TIME == */}

            <hr />

            {/* CONTAINER OF DEGREE + CLOUD ICON */}
            <div className="cardContentRight">
              {/* DEGREE & DESCRIPTION */}
              <div>
                {/* TEMP */}
                <div>
                  <Typography variant="h1" sx={{ textAlign: "right" }}>
                    38
                  </Typography>
                  {/* TODO: TEMP IMAGE */}
                </div>
                {/*== TEMP ==*/}

                <Typography variant="h6">broken clouds</Typography>

                {/* MIN & MAX */}
                <div className="ContentRightDegree">
                  <h5>الصغرى: 34</h5>
                  <h5>|</h5>
                  <h5>الكبرى: 34</h5>
                </div>
              </div>
              {/*== DEGREE & DESCRIPTION ==*/}

              <CloudIcon
                sx={{
                  fontSize: "200px",
                  color: "white",
                }}
              />
            </div>
            {/*= CONTAINER OF DEGREE + CLOUD ICON ==*/}
          </div>
          {/* == CONTENT == */}
        </div>
        {/*== CARD ==*/}

        {/* TRANSLATION CONTAINER */}
        <div className="btnTranslate" dir="rtl">
          <Button sx={{ color: "white" }} variant="text">
            إنجليزي
          </Button>
        </div>
        {/*== TRANSLATION CONTAINER ==*/}
      </div>
      {/*== CONTENT CONTAINER ==*/}
    </Container>
  );
}
