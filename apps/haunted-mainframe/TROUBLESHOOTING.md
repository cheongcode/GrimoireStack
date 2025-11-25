# 🔧 Haunted Mainframe Monitor - Troubleshooting Guide

## Common Issues and Solutions

### Issue: "Failed to fetch" or Network Error

**Problem:** The dashboard shows a red error message saying "Failed to fetch" or network error.

**Solution:**
1. Make sure the dev server is running on port 3001
2. Check that the API routes exist in `app/api/legacy/`
3. Verify CSV files exist in the `data/` directory
4. Clear browser cache and hard refresh (Ctrl+Shift+R)

**Quick Fix:**
```bash
# Restart the server
npm run dev:haunted
```

### Issue: Data Not Displaying

**Problem:** The dashboard loads but shows no jobs or errors.

**Solution:**
1. Check that CSV files exist:
   - `apps/haunted-mainframe/data/mainframe-jobs.csv`
   - `apps/haunted-mainframe/data/mainframe-errors.csv`

2. Verify API endpoints are working:
   - Open http://localhost:3001/api/legacy/mainframe-jobs
   - Open http://localhost:3001/api/legacy/mainframe-errors
   - Both should return JSON data

3. Check browser console for errors (F12)

### Issue: Port 3001 Already in Use

**Problem:** Error message says port 3001 is already in use.

**Solution:**
1. Stop any other process using port 3001
2. Or change the port in `package.json`:
   ```json
   "dev": "next dev -p 3005"
   ```

### Issue: Styling Not Applied

**Problem:** The page loads but doesn't have the spooky green theme.

**Solution:**
1. Verify `app/globals.css` exists
2. Check that `layout.tsx` imports globals.css:
   ```typescript
   import './globals.css'
   ```
3. Clear Next.js cache:
   ```bash
   rm -rf .next
   npm run dev:haunted
   ```

### Issue: TypeScript Errors

**Problem:** TypeScript compilation errors.

**Solution:**
1. Check `tsconfig.json` is properly configured
2. Run type check:
   ```bash
   npx tsc --noEmit
   ```
3. Install missing dependencies:
   ```bash
   npm install
   ```

### Issue: CSV Parsing Errors

**Problem:** Data loads but looks incorrect or malformed.

**Solution:**
1. Verify CSV files have proper headers
2. Check for extra commas or line breaks
3. Ensure timestamps are in ISO format
4. Verify no special characters in data

### Issue: Error Spikes Not Showing

**Problem:** Errors load but no spikes are detected.

**Solution:**
1. Check that errors have timestamps
2. Verify at least 3 errors occur within the same hour
3. Look at the error spike threshold in `page.tsx`:
   ```typescript
   const errorSpikes = Object.entries(errorsByHour).filter(([_, count]) => count >= 3)
   ```
4. Lower the threshold if needed (e.g., `count >= 2`)

### Issue: Slow Loading

**Problem:** Dashboard takes a long time to load.

**Solution:**
1. Reduce the limit in API calls:
   ```typescript
   fetch('/api/legacy/mainframe-jobs?limit=25')
   ```
2. Check CSV file size (should be small for demo)
3. Clear browser cache
4. Restart dev server

### Issue: CORS Errors

**Problem:** Browser console shows CORS errors.

**Solution:**
This shouldn't happen since we're using relative URLs, but if it does:
1. Verify fetch URLs don't include `http://localhost:3000`
2. Use relative URLs: `/api/legacy/...`
3. Restart the dev server

### Issue: Module Not Found

**Problem:** Error about missing modules or dependencies.

**Solution:**
```bash
# Reinstall dependencies
npm install

# Or install for specific workspace
npm install --workspace=@grimoirestack/haunted-mainframe
```

## Debugging Tips

### Check API Responses

Open these URLs in your browser:
- http://localhost:3001/api/legacy/mainframe-jobs
- http://localhost:3001/api/legacy/mainframe-errors

Both should return JSON with data arrays.

### Check Browser Console

1. Open browser DevTools (F12)
2. Go to Console tab
3. Look for red error messages
4. Check Network tab for failed requests

### Check Server Logs

Look at the terminal where you ran `npm run dev:haunted` for:
- Compilation errors
- Runtime errors
- API request logs

### Verify File Structure

Ensure these files exist:
```
apps/haunted-mainframe/
├── app/
│   ├── api/
│   │   └── legacy/
│   │       ├── mainframe-jobs/route.ts
│   │       └── mainframe-errors/route.ts
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── data/
│   ├── mainframe-jobs.csv
│   └── mainframe-errors.csv
```

## Still Having Issues?

1. **Clear everything and restart:**
   ```bash
   rm -rf .next
   rm -rf node_modules
   npm install
   npm run dev:haunted
   ```

2. **Check the main README:**
   - See `apps/haunted-mainframe/README.md`
   - Follow the Quick Start guide

3. **Verify prerequisites:**
   - Node.js 18+ installed
   - npm 9+ installed
   - All dependencies installed

4. **Check the implementation docs:**
   - See `apps/haunted-mainframe/IMPLEMENTATION.md`
   - Review what was built

## Quick Checklist

Before asking for help, verify:
- [ ] Dev server is running on port 3001
- [ ] CSV files exist in `data/` directory
- [ ] API endpoints return data
- [ ] No TypeScript errors
- [ ] Browser console shows no errors
- [ ] Correct Node.js version (18+)
- [ ] Dependencies installed
- [ ] Port 3001 is not in use by another app

## Success Indicators

When everything is working:
- ✅ Server starts without errors
- ✅ Dashboard loads at http://localhost:3001
- ✅ Green terminal theme is applied
- ✅ Metric cards show numbers
- ✅ Jobs table displays 15 rows
- ✅ Errors table displays 10 rows
- ✅ Error spikes section appears (if spikes exist)
- ✅ No red error messages
- ✅ Hover effects work on tables

---

If you've tried everything and it still doesn't work, check the main GrimoireStack documentation or create an issue with:
- Error messages
- Browser console output
- Server terminal output
- Steps to reproduce
