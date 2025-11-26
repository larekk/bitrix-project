import express from "express";
import axios from "axios";
import cors from "cors";

const app = express();
app.use(cors());

// ваш вебхук
const BITRIX_WEBHOOK = "https://your.bitrix24.ru/rest/ID/WEBHOOK_CODE/";

async function getAllCompanies() {
    const companies = [];
    let start = 0;

    while (true) {
        const url = `${BITRIX_WEBHOOK}crm.company.list?start=${start}`;

        const res = await axios.post(url, {
            order: { ID: "ASC" },
            select: ["ID", "TITLE"]
        });

        companies.push(...res.data.result);

        if (!res.data.next) break;
        start = res.data.next;
    }

    return companies;
}

app.get("/companies", async (req, res) => {
    try {
        const companies = await getAllCompanies();
        res.json(companies);
    } catch (e) {
        res.status(500).json({ error: e.toString() });
    }
});

app.listen(3000, () => console.log("Backend started: http://localhost:3000"));
