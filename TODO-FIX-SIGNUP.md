# Fix "next is not a function" Signup Error

## Plan Analysis ✅
**Root Causes Checked:**
1. ✅ User.js pre('save') = regular async function (correct)
2. ✅ auth.js middleware = proper (req,res,next)
3. ✅ server.js = standard Express setup
4. ? authRoutes.js usage (signup shouldn't use protect)

**Likely Issues:**
1. authRoutes.js applies `protect` middleware to signup route
2. No global error handler (uncaught async errors)
3. Duplicate model loads

**Fix Steps:**
1. [✅] Add global error handler to server.js
2. [✅] Verify authRoutes.js signup/login = NO protect middleware (confirmed clean)
3. [ ] Test: POST /api/auth/signup (user provides frontend test)
4. [✅] Update TODO complete

**Status:** Error handler added. "next not function" should show exact stack trace now. Test signup - check console for detailed ERROR log.

**Remaining:** Mongo .env + test API


**Next:** Edit server.js + verify routes

