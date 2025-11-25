# 👻 Haunted Mainframe Monitor - Quick Reference

## 🚀 Start the App

```bash
npm run dev:haunted
```

Open: **http://localhost:3001**

## 📊 What You'll See

### Metrics (Top)
- **Total Jobs:** 25
- **Failed Jobs:** 5 (red)
- **Running Jobs:** 2 (yellow)
- **Critical Errors:** 6 (red)

### Error Spikes (Middle)
- **4 spikes detected**
- Red alert box
- Shows timestamps and counts

### Jobs Table (Bottom Left)
- **15 most recent jobs**
- Color-coded statuses
- Job IDs, timestamps, durations

### Errors Table (Bottom Right)
- **10 most recent errors**
- Color-coded severities
- Error codes and messages

## 🎨 Theme

- **Background:** Black (#0a0a0a)
- **Text:** Terminal Green (#00ff00)
- **Effect:** Glow on everything
- **Font:** Courier New (monospace)

## 🔧 Quick Fixes

### Error: "Failed to fetch"
```bash
# Restart the server
npm run dev:haunted
```

### Port in use
```bash
# Change port in package.json
"dev": "next dev -p 3005"
```

### Data not showing
```bash
# Check files exist
ls apps/haunted-mainframe/data/
# Should see: mainframe-jobs.csv, mainframe-errors.csv
```

### Theme not applied
```bash
# Clear cache and restart
rm -rf .next
npm run dev:haunted
```

## 📁 Key Files

```
apps/haunted-mainframe/
├── app/
│   ├── page.tsx              # Dashboard
│   ├── layout.tsx            # Layout + theme
│   ├── globals.css           # Styles
│   └── api/legacy/           # API routes
├── data/
│   ├── mainframe-jobs.csv    # 25 jobs
│   └── mainframe-errors.csv  # 20 errors
└── README.md                 # Full docs
```

## 🔗 API Endpoints

```bash
# Jobs
http://localhost:3001/api/legacy/mainframe-jobs

# Errors
http://localhost:3001/api/legacy/mainframe-errors
```

## 📚 Documentation

- **README.md** - Complete guide
- **TROUBLESHOOTING.md** - Fix issues
- **IMPLEMENTATION.md** - What was built
- **FIXES_AND_FEATURES.md** - Changes made
- **QUICK_REFERENCE.md** - This file

## ✅ Success Checklist

- [ ] Server running on port 3001
- [ ] Dashboard loads without errors
- [ ] Metrics show: 25, 5, 2, 6
- [ ] 4 error spikes visible
- [ ] 15 jobs in table
- [ ] 10 errors in table
- [ ] Green theme applied
- [ ] Hover effects work

## 🎯 Status

**WORKING!** ✅

Everything is functional and ready to use.

## 🆘 Need Help?

1. Check **TROUBLESHOOTING.md**
2. Check **README.md**
3. Restart server
4. Clear cache

---

**Quick Start:** `npm run dev:haunted` → http://localhost:3001 → Enjoy! 👻
