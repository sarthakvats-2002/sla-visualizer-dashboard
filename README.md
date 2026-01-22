# 🎯 SLA Visualizer Dashboard

In e-commerce supply chains, Service Level Agreement (SLA) predictions often don't match ground reality. When SLAs are **overestimated**, customers see longer delivery times (e.g., 9 days) even though actual delivery happens much faster (e.g., 5 days) — leading to lost sales as customers abandon their purchase. When SLAs are **underestimated**, the reverse happens: customers are promised quick delivery (e.g., 3 days) but receive their order later (e.g., 5 days) — resulting in poor customer experience and dissatisfaction.

This dashboard addresses this critical gap by visualizing the difference between configured SLAs (what customers are told) and actual performance (what really happens on the ground). It analyzes data across four key supply chain segments — Transport, Mother Hubs, Pickup Hubs, and Delivery Hubs — to identify where predictions are inaccurate. The system calculates an **Impact Score** for each discrepancy based on both the size of the gap and the volume of affected shipments, automatically prioritizing the highest-impact issues that need immediate attention.

By surfacing these insights, teams can make data-driven corrections to their master data, ensuring SLA predictions are accurate. This leads to better customer promises, fewer lost sales from overestimation, and improved satisfaction from meeting (or beating) committed timelines.

---

## 🎬 How It Works (End-to-End)

### **1. Data Input**
You provide CSV data with:
- **Config SLA**: What you tell customers (e.g., 3.5 days)
- **Actual P95**: What actually happens 95% of the time (e.g., 2.1 days)
- **Volume**: How many orders (e.g., 14,500 shipments)

### **2. Dashboard Analyzes**
For each route/hub, it calculates:

```
Buffer Gap = Config SLA - Actual P95
Example: 3.5 - 2.1 = 1.4 days (overestimating by 1.4 days!)

Impact Score = (Buffer Gap × Volume) / 150
Example: (1.4 × 14500) / 150 = 135 (high priority!)

Suggested SLA = Actual P95 + 0.1 days safety margin
Example: 2.1 + 0.1 = 2.2 days (what you should tell customers)
```

### **3. Prioritization**
Tables automatically sort by **Impact Score** - highest impact issues show first.

### **4. Review & Action**
Click "Review" on any row to see:
- Detailed analysis
- Current vs actual performance
- Recommended SLA update
- Business impact

### **5. Apply Changes**
Simulate updating master data with the suggested SLA.

---

## 📊 Dashboard Structure

### **4 Tabs (Supply Chain Segments):**

1. **Transport** - Routes between hubs
   - From: `WH_BLR_01` → To: `MH_DEL_02`
   - Shows: Transit time accuracy

2. **Mother Hub** - Hub processing operations
   - Hub: `DEL_MH_01` → Process: `Resortation`
   - Shows: Resortation/Crossdocking time accuracy

3. **Pickup Hub** - First-mile seller pickups
   - Hub: `HYD_PH_01` → Cluster: `Cluster_South`
   - Shows: Pickup time accuracy

4. **Delivery Hub** - Last-mile delivery
   - Hub: `MAA_DH_01` → Slot: `Morning_Run`
   - Shows: Delivery time accuracy

### **Each Tab Shows:**
- ✅ From/To identifiers
- ✅ Volume (shipments)
- ✅ Config SLA (what customers see)
- ✅ Actual P95 (what happens 95% of time)
- ✅ Actual P99 (what happens 99% of time)
- ✅ Buffer Gap (the problem!)
- ✅ Suggested SLA (the fix!)
- ✅ Impact Score (priority)
- ✅ Review button (see details)

---

## 🚀 Getting Started

### **Step 1: Install**
```bash
npm install
```

### **Step 2: Run**
```bash
npm run dev
```

### **Step 3: Open**
```
http://localhost:3000
```

**That's it!** The dashboard loads with sample data automatically.

---

## 📤 Using Your Own Data

### **Method 1: Upload via UI** ⭐ (Easiest)
1. Click **Upload icon** (📤) in left sidebar
2. Choose your CSV file
3. Done! Data appears in tables

### **Method 2: Replace Sample Files**
Put your CSV files here:
```
sample-data/
├── transport-data.csv    (Transport routes)
├── mh-data.csv          (Mother hub operations)
├── fm-data.csv          (Pickup hub data)
└── dh-data.csv          (Delivery hub data)
```

Then refresh the page.

---

## 📝 CSV Format Explained

### **Your CSV needs these exact columns:**

```csv
from_id,to_id,category,type,shipments,mdm_sla,p95,p99
```

### **Example Row:**
```csv
WH_BLR_01,MH_DEL_02,Transport,FA (Transit),14500,3.5,2.1,2.8
```

### **What Each Column Means:**

| Column | What It Is | Example | Notes |
|--------|------------|---------|-------|
| `from_id` | Source hub code | `WH_BLR_01` | Your internal hub identifier |
| `to_id` | Destination hub/process | `MH_DEL_02` | Could be hub, process step, or time slot |
| `category` | Which tab it goes in | `Transport` | Must be: Transport, Motherhub, PH, or DH |
| `type` | Operation type | `FA (Transit)` | Descriptive label |
| `shipments` | Number of orders | `14500` | Volume - used for impact calculation |
| `mdm_sla` | Config SLA (days) | `3.5` | What you currently tell customers |
| `p95` | Actual P95 (days) | `2.1` | 95th percentile actual time |
| `p99` | Actual P99 (days) | `2.8` | 99th percentile actual time |

### **Category Values:**
- `Transport` → Goes to Transport tab
- `Motherhub` → Goes to Mother Hub tab
- `PH` → Goes to Pickup Hub tab
- `DH` → Goes to Delivery Hub tab

---

## 🎯 Real Example Walkthrough

### **Your Data:**
```csv
from_id,to_id,category,type,shipments,mdm_sla,p95,p99
WH_BLR_01,MH_DEL_02,Transport,FA (Transit),14500,3.5,2.1,2.8
```

### **What Dashboard Shows:**

**Transport Tab → First Row (highest impact):**

| From | To | Volume | Config SLA | Actual P95 | Buffer Gap | Impact | Suggested |
|------|----|----|------------|------------|------------|--------|-----------|
| WH_BLR_01 | MH_DEL_02 | 14,500 | 3.5d | 2.1d | **-1.4d** | **135** | 2.2d |

### **What This Means:**
1. ❌ **Problem**: You tell customers 3.5 days, but it actually takes 2.1 days
2. 💰 **Cost**: Overestimating by 1.4 days on 14,500 orders
3. 📊 **Priority**: Impact score 135 (very high - shows first in table)
4. ✅ **Fix**: Update config to 2.2 days

### **Click "Review" Button Shows:**
- **Current MDM Config**: 3.5 days
- **Actual P95**: 2.1 days  
- **Analysis Sample**: 14,500 orders
- **Buffer to Remove**: 1.4 days
- **Proposed Update**: 2.2 days (P95 + 0.1 safety)

### **Click "Apply MDM Revision" Button:**
- Simulates updating master data
- Shows success notification
- Row updates to "Updated" status

---

## 🔍 Using the Dashboard

### **Filters:**
- **From Hub**: Filter by source hub
- **To Hub**: Filter by destination
- **Global Search**: Search any text

### **Tables:**
- Auto-sort by impact (highest first)
- Hover for visual feedback
- Color-coded gaps (red = overestimation)

### **Review Modal:**
- Click "Review" on any row
- Slides in from right
- Shows detailed analytics
- Apply or cancel update

### **Reset Data:**
- Click Refresh icon (🔄) in sidebar
- Resets to sample data

---

## 🛠️ Tech Stack

Built with modern web technologies:
- **React 18** + **TypeScript** - Type-safe UI
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Modern styling
- **Lucide React** - Beautiful icons
- **PapaParse** - CSV parsing

---

## 📂 Project Structure

```
src/
├── App.tsx                 # Main dashboard (all logic here)
├── index.css              # Global styles
└── main.tsx               # App entry point

sample-data/
├── transport-data.csv     # Sample transport routes
├── mh-data.csv           # Sample mother hub data
├── fm-data.csv           # Sample pickup hub data
└── dh-data.csv           # Sample delivery hub data

public/                    # Static assets
package.json              # Dependencies
```

**Note:** The entire dashboard is in `App.tsx` - single file architecture for simplicity.

---

## 🎤 For Hackathon Demo

### **Demo Script (2 minutes):**

1. **Problem** (15 sec):
   - "SLA predictions are inaccurate - overestimation loses sales, underestimation disappoints customers"

2. **Solution** (30 sec):
   - "Our dashboard visualizes gaps between config and actual SLAs across 4 supply chain segments"
   - "Prioritizes fixes by business impact"

3. **Show** (60 sec):
   - Open Transport tab
   - "See this Mumbai-Delhi route? We tell customers 3.5 days, but actual is 2.1 days"
   - Click Review button
   - "Dashboard recommends 2.2 days based on P95 + safety margin"
   - "Impact score 135 - high priority fix affecting 14,500 shipments"

4. **Features** (15 sec):
   - CSV upload for your data
   - Filters and search
   - 4 segments covered

**Key Message:**
> "Data-driven SLA corrections to improve customer experience and reduce lost sales."

---

## 🎨 Design Features

- ✨ Dark theme with gradient effects
- 🎨 Glassmorphism (frosted glass effect)
- 📱 Responsive (works on mobile)
- ⚡ Smooth animations
- 🔍 Intuitive UI
- 🎯 Clean, professional look

---

## ❓ FAQ

**Q: What if my CSV has different column names?**
A: The upload accepts alternatives: `from_hub`, `config_sla`, `actual_p95`, `volume`

**Q: Can I mix different categories in one CSV?**
A: Yes! Each row goes to its corresponding tab based on the `category` column.

**Q: What happens if I upload bad data?**
A: Invalid rows are skipped. You'll see how many rows loaded successfully.

**Q: How is P95 different from P99?**
A: P95 = 95% of deliveries happen by this time. P99 = 99% of deliveries. We use P95 for recommendations.

**Q: Why divide by 150 for impact score?**
A: Scaling factor to make scores readable. (1.4 × 14500) / 150 = 135 is easier to read than 20,300.

---

## 🐛 Troubleshooting

**CSV upload not working?**
- Check column names match exactly (case-sensitive)
- Verify `category` is: Transport, Motherhub, PH, or DH
- Make sure numeric fields don't have commas or text

**Port 3000 in use?**
```bash
npm run dev -- --port 3001
```

**Dependencies not installing?**
```bash
rm -rf node_modules package-lock.json
npm install
```

---

## 🚀 Quick Commands

```bash
# First time setup
npm install
npm run dev

# Other commands
npm run build         # Production build
npm run preview       # Preview build
npm run lint          # Check code quality
```

---

## 📄 License

Built for **Hackathon 2026** - "Platforms for the Future" theme

---

## ✅ You're Ready!

1. ✅ Run `npm install` then `npm run dev`
2. ✅ Open `http://localhost:3000`
3. ✅ Click through the tabs
4. ✅ Click "Review" on high-impact items
5. ✅ Try uploading `sample-upload-template.csv`
6. ✅ Ready for demo!

**Happy visualizing!** 🎯
