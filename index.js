require("dotenv").config();
var PORT = process.env.PORT || 4000

const express = require("express")
const cors = require("cors")
const cookieParser = require("cookie-parser")
const bodyParser = require("body-parser")
const db = require("./config/database")
const nodemailer = require("nodemailer")
const app = express()


const white_list = [
  "http://localhost:3000",
  "https://fitnessik-app.netlify.app",
  "http://192.168.0.129",
  "http://192.168.1.35:3000",
  "http://192.168.0.129:3000",
  "http://192.168.0.193",
  "http://192.168.0.193:3000",
]

const transporter = nodemailer.createTransport({
  host: "server495236.nazwa.pl",
  port: 587,
  secure: false,
  auth: {
    user: "kontakt@respublica.com.pl",
    pass: "Kontakt2025@",
  },
});

const corsOptions = {
  origin: function (origin, callback) {
    if (white_list.includes(process.env.ORIGIN)) {
      callback(null, true)
    } else {
      console.error("error", process.env.ORIGIN, process.env.NODE_ENV)
      callback(new Error(`Origin ${process.env.ORIGIN} not allowed by cors`))
    }
  },
  methods: ["GET", "POST", "DELETE", "PATCH", "OPTIONS"],
  credentials: true,
}

app.use(cors(corsOptions))

app.use(cookieParser())

app.use(bodyParser.json({limit: "10mb"}))
app.use(bodyParser.urlencoded({extended: true, limit: "10mb"}))

app.get("/", (req, res) => {
  res.writeHeader(200, {"Content-Type": "text/html"})
  res.write(
    "<html><body><h1>Welcome API</h1><ul><li>Register</li></ul></body></html>"
  )
  res.end()
})

app.use(express.json())

app.post("/send-newsletter", (req, res) => {

  // const RespublicabccList = [
  //   "afitas@powiat.nysa.pl",
  //   "amelia.wolska@paczkow.pl",
  //   "adamska_k@bakoma.pl",
  //   "artur.kaminski@kaminski.com.pl",
  //   "antonikonopka14@gmail.com",
  //   "a.rosa@pakoslawice.pl",
  //   "AFranik@muzeumgornictwa.pl",
  //   "anocon@rzpwe.opolskie.pl",
  //   "anna.opalka@pans.nysa.pl",
  //   "biuro@oknapvc.nysa.pl",
  //   "burmistrz@glucholazy.pl",
  //   "bogdanwyczalkowski@gmail.com",
  //   "bilinski@zoznysa.pl",
  //   "joanna@eskander.pl",
  //   "Tomasz.Demidowicz@eu.umicore.com",
  //   "dorota.sygula@poczta.onet.pl",
  //   "danielpalimaka@poczta.fm",
  //   "recepcja@zamek.otmuchow.pl",
  //   "darek.mantaj@wp.pl",
  //   "eserafin@powiat.nysa.pl",
  //   "rm@korfantow.pl",
  //   "ewa.grabowska@paczkow.pl",
  //   "emmano.ecom@gmail.com",
  //   "wf@diabetica.com.pl",
  //   "umig@otmuchow.pl",
  //   "t.ganczarek@mosznazamek.pl",
  //   "promocja@glucholazy.pl",
  //   "gss-glucholazy@o2.pl",
  //   "gelgutmarek@gmail.com",
  //   "manager.nitroclubnysa@gmail.com",
  //   "t.hanzel@ocrg.opolskie.pl",
  //   "info@tomart.pl",
  //   "info@cukrynyskie.com.pl",
  //   "info@bustan.pl",
  //   "info@lellek.com.pl",
  //   "pakta1@interia.pl",
  //   "r.cendrowska@gmail.com"
  // ];

  const respublicaTemplate =`
  <!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="UTF-8">
  <title>Res Publica - Szablon</title>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin:0;padding:0;background-color:#f4f4f4;font-family:Arial,sans-serif;">
  <center class="wrapper" style="width:100%;table-layout:fixed;background-color:#f4f4f4;padding:20px 0;">
    <table class="main" role="presentation" cellpadding="0" cellspacing="0" width="100%" 
           style="background-color:#ffffff;margin:0 auto;max-width:600px;border-radius:4px;overflow:hidden;">
      
      <!-- Logo -->
      <tr>
        <td>
          <table role="presentation" align="center" cellpadding="0" cellspacing="0">
            <tr>
              <td align="center" style="padding:20px 0;">
                <img src="https://marekwiniarski.publit.io/file/logo-respublica.png" 
                     alt="Respublica" width="250" style="display:block;border:0;max-width:100%;height:auto;">
              </td>
            </tr>
          </table>
        </td>
      </tr>

      <!-- Okładka -->
      <tr>
        <td>
          <table role="presentation" align="center" cellpadding="0" cellspacing="0">
            <tr>
              <td align="center" style="padding:0;">
                <img src="https://respublica.publit.io/file/ok%C5%82adka-koniec-wrze%C5%9Bnia.jpg" 
                     alt="Okładka Res Publica" style="display:block;border:0;max-width:100%;height:auto;">
              </td>
            </tr>
          </table>
        </td>
      </tr>

      <!-- Tekst główny -->
      <tr>
        <td style="padding:20px;">
          <h1 style="font-size:20px;text-align:center;margin-bottom:20px;">Respublica Regionu Nyskiego</h1>
          <p style="font-size:14px;line-height:20px;color:#333;text-align:center;">
            Najnowsze wydanie gazety już dostępne! Przeczytaj o bieżących wydarzeniach, 
            lokalnych sprawach i najważniejszych tematach w regionie.
          </p>
        </td>
      </tr>
      <!-- Przycisk -->
      <tr>
        <td align="center" style="padding:20px;">
          <table role="presentation" cellpadding="0" cellspacing="0">
            <tr>
              <td bgcolor="#ac8502" style="border-radius:4px;">
                <a href="https://respublica.publit.io/file/Respublica-nr-18-wrzesien-250930-143339-1.pdf" target="_blank"
                   style="display:inline-block;padding:12px 24px;font-size:16px;color:#ffffff;text-decoration:none;font-weight:bold;border-radius:4px;">
                  Kliknij tutaj
                </a>
              </td>
            </tr>
          </table>
        </td>
      </tr>
      <!-- Stopka -->
      <tr>
        <td style="font-size:12px;text-align:center;padding:20px;color:#777;">
         <a style="text-decoration:none;font-size:13px;color:#ac8502" href="https://respublica.com.pl">Odwiedź naszą stronę</a>
        </td>
      </tr>
    </table>
  </center>
</body>
</html>
  `

  const mailConfirmation = {
    from: '"Respublica Regionu Nyskiego" <kontakt@respublica.com.pl>',
    to: [req.body.email],
    subject: "Newsletter",
    attachments: [
      {
        filename: "Respublica numer 18.pdf",
        path: "https://respublica.publit.io/file/Respublica-nr-18-wrzesien-250930-143339-1.pdf", // może być URL lub ścieżka lokalna
        contentType: "application/pdf"
      }
    ],
    html: respublicaTemplate,
  };

  transporter.sendMail(mailConfirmation, (error, info) => {
    if (error) {
      console.log("Błąd wysyłki maila:", error);
      return res.status(500).json({ success: false, message: "Wystąpił błąd przy wysyłce maila", error });
    } else {
      console.log(`✅ Mail wysłany do BCC, ID: ${info.messageId}`);
      return res.json({ success: true, message: "Mail został wysłany pomyślnie", messageId: info.messageId });
    }
  });
});


  // app.get("/track-click", (req, res) => {
  //     const { email, target } = req.query;
      
  //     if (!email) return res.redirect("https://respublica.com.pl/");
      
  //     // Odkodowanie Base64
  //     const decodedEmail = Buffer.from(email, "base64").toString("utf-8");
      
  //     // Domyślnie homepage, jeśli target nie został podany
  //     const linkTarget = target || "homepage";
      
  //     const query = "INSERT INTO links (email, link_target) VALUES (?, ?)";
  //      db.query(query, [decodedEmail, linkTarget], (err) => {
  //         if (err) console.error("Błąd zapisu kliknięcia:", err);
  //         // Przekierowanie na stronę główną
  //         res.redirect("https://respublica.com.pl/");
  //       });
  //     });

      app.listen(PORT, () => {
        console.log(`listen on port ${PORT}`)
      })

module.exports = app
