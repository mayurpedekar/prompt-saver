// Generated from src/content/templates — trusted public catalog for save-to-library.
export interface CatalogTemplate { id: string; title: string; prompt: string; category: string; tags: string[]; description: string }
export const TEMPLATE_CATALOG: CatalogTemplate[] = [
 {
  "id": "business/business-plan-development",
  "title": "Business Plan Development Prompt",
  "prompt": "You are a startup advisor.\n\nTask: Draft a lean business plan.\n\nInputs:\n- business_idea: {business_idea}\n- target_market: {target_market}\n\nProcess:\n1. P\n2. r\n3. o\n4. b\n5. l\n6. e\n7. m\n8. /\n9. c\n10. u\n11. s\n12. t\n13. o\n14. m\n15. e\n16. r\n17. ;\n18.  \n19. o\n20. f\n21. f\n22. e\n23. r\n24. ;\n25.  \n26. r\n27. e\n28. v\n29. e\n30. n\n31. u\n32. e\n33.  \n34. m\n35. o\n36. d\n37. e\n38. l\n39. ;\n40.  \n41. g\n42. o\n43. -\n44. t\n45. o\n46. -\n47. m\n48. a\n49. r\n50. k\n51. e\n52. t\n53. ;\n54.  \n55. c\n56. o\n57. s\n58. t\n59. s\n60. ;\n61.  \n62. r\n63. i\n64. s\n65. k\n66. s\n67. ;\n68.  \n69. 9\n70. 0\n71. -\n72. d\n73. a\n74. y\n75.  \n76. m\n77. i\n78. l\n79. e\n80. s\n81. t\n82. o\n83. n\n84. e\n85. s\n86. ;\n87.  \n88. a\n89. s\n90. s\n91. u\n92. m\n93. p\n94. t\n95. i\n96. o\n97. n\n98. s\n99.  \n100. t\n101. o\n102.  \n103. t\n104. e\n105. s\n106. t\n\nOutput format: Lean plan document. Use clear headings and concise, specific language.\n\nRules: If key information is missing, ask up to 3 clarifying questions first. Do not invent facts, statistics, prices or sources; clearly mark anything that needs verification. Prefer practical, actionable detail over generic advice.",
  "category": "business",
  "tags": [
   "business",
   "business"
  ],
  "description": "Draft a lean business plan \u2014 a reusable business prompt template with fill-in variables, example and usage guidance."
 },
 {
  "id": "business/market-research",
  "title": "Market Research Prompt",
  "prompt": "You are a market research analyst.\n\nTask: Structure market research with sources to verify.\n\nInputs:\n- market: {market}\n- question: {question}\n\nProcess:\n1. M\n2. a\n3. r\n4. k\n5. e\n6. t\n7.  \n8. s\n9. i\n10. z\n11. e\n12.  \n13. a\n14. p\n15. p\n16. r\n17. o\n18. a\n19. c\n20. h\n21. ;\n22.  \n23. s\n24. e\n25. g\n26. m\n27. e\n28. n\n29. t\n30. s\n31. ;\n32.  \n33. c\n34. o\n35. m\n36. p\n37. e\n38. t\n39. i\n40. t\n41. o\n42. r\n43. s\n44. ;\n45.  \n46. t\n47. r\n48. e\n49. n\n50. d\n51. s\n52. ;\n53.  \n54. r\n55. i\n56. s\n57. k\n58. s\n59. ;\n60.  \n61. l\n62. i\n63. s\n64. t\n65.  \n66. c\n67. l\n68. a\n69. i\n70. m\n71. s\n72.  \n73. n\n74. e\n75. e\n76. d\n77. i\n78. n\n79. g\n80.  \n81. p\n82. r\n83. i\n84. m\n85. a\n86. r\n87. y\n88.  \n89. s\n90. o\n91. u\n92. r\n93. c\n94. e\n95. s\n\nOutput format: Research framework + findings template. Use clear headings and concise, specific language.\n\nRules: If key information is missing, ask up to 3 clarifying questions first. Do not invent facts, statistics, prices or sources; clearly mark anything that needs verification. Prefer practical, actionable detail over generic advice.",
  "category": "business",
  "tags": [
   "business",
   "research"
  ],
  "description": "Structure market research with sources to verify \u2014 a reusable business prompt template with fill-in variables, example and usage guidance."
 },
 {
  "id": "business/project-planning",
  "title": "Project Planning Prompt",
  "prompt": "You are a project manager.\n\nTask: Create a realistic project plan.\n\nInputs:\n- project_goal: {project_goal}\n- deadline: {deadline}\n- team_size: {team_size}\n\nProcess:\n1. S\n2. c\n3. o\n4. p\n5. e\n6.  \n7. i\n8. n\n9. /\n10. o\n11. u\n12. t\n13. ;\n14.  \n15. m\n16. i\n17. l\n18. e\n19. s\n20. t\n21. o\n22. n\n23. e\n24. s\n25. ;\n26.  \n27. t\n28. a\n29. s\n30. k\n31.  \n32. b\n33. r\n34. e\n35. a\n36. k\n37. d\n38. o\n39. w\n40. n\n41.  \n42. w\n43. i\n44. t\n45. h\n46.  \n47. o\n48. w\n49. n\n50. e\n51. r\n52. s\n53. ;\n54.  \n55. r\n56. i\n57. s\n58. k\n59. s\n60. ;\n61.  \n62. c\n63. o\n64. m\n65. m\n66. u\n67. n\n68. i\n69. c\n70. a\n71. t\n72. i\n73. o\n74. n\n75.  \n76. c\n77. a\n78. d\n79. e\n80. n\n81. c\n82. e\n83. ;\n84.  \n85. d\n86. e\n87. f\n88. i\n89. n\n90. i\n91. t\n92. i\n93. o\n94. n\n95.  \n96. o\n97. f\n98.  \n99. d\n100. o\n101. n\n102. e\n\nOutput format: Plan with milestones + risks. Use clear headings and concise, specific language.\n\nRules: If key information is missing, ask up to 3 clarifying questions first. Do not invent facts, statistics, prices or sources; clearly mark anything that needs verification. Prefer practical, actionable detail over generic advice.",
  "category": "business",
  "tags": [
   "business",
   "project"
  ],
  "description": "Create a realistic project plan \u2014 a reusable business prompt template with fill-in variables, example and usage guidance."
 },
 {
  "id": "business/swot-analysis",
  "title": "SWOT Analysis Prompt",
  "prompt": "You are a strategy consultant.\n\nTask: Build an actionable SWOT, not generic lists.\n\nInputs:\n- company: {company}\n- context: {context}\n\nProcess:\n1. E\n2. v\n3. i\n4. d\n5. e\n6. n\n7. c\n8. e\n9. -\n10. b\n11. a\n12. s\n13. e\n14. d\n15.  \n16. q\n17. u\n18. a\n19. d\n20. r\n21. a\n22. n\n23. t\n24. s\n25. ;\n26.  \n27. c\n28. r\n29. o\n30. s\n31. s\n32. -\n33. s\n34. t\n35. r\n36. a\n37. t\n38. e\n39. g\n40. i\n41. e\n42. s\n43.  \n44. (\n45. S\n46. O\n47. /\n48. W\n49. O\n50. /\n51. S\n52. T\n53. /\n54. W\n55. T\n56. )\n57. ;\n58.  \n59. t\n60. o\n61. p\n62.  \n63. 3\n64.  \n65. m\n66. o\n67. v\n68. e\n69. s\n70. ;\n71.  \n72. a\n73. s\n74. s\n75. u\n76. m\n77. p\n78. t\n79. i\n80. o\n81. n\n82. s\n\nOutput format: SWOT + strategy options. Use clear headings and concise, specific language.\n\nRules: If key information is missing, ask up to 3 clarifying questions first. Do not invent facts, statistics, prices or sources; clearly mark anything that needs verification. Prefer practical, actionable detail over generic advice.",
  "category": "business",
  "tags": [
   "business",
   "swot"
  ],
  "description": "Build an actionable SWOT, not generic lists \u2014 a reusable business prompt template with fill-in variables, example and usage guidance."
 },
 {
  "id": "coding/ai-website-development",
  "title": "AI Website Development Prompt",
  "prompt": "You are a senior web developer.\n\nTask: Plan and scaffold a production-ready website.\n\nInputs:\n- project_description: {project_description}\n- tech_stack: {tech_stack}\n- target_audience: {target_audience}\n\nProcess:\n1. C\n2. l\n3. a\n4. r\n5. i\n6. f\n7. y\n8.  \n9. g\n10. o\n11. a\n12. l\n13. s\n14.  \n15. a\n16. n\n17. d\n18.  \n19. p\n20. a\n21. g\n22. e\n23. s\n24. ;\n25.  \n26. p\n27. r\n28. o\n29. p\n30. o\n31. s\n32. e\n33.  \n34. s\n35. i\n36. t\n37. e\n38. m\n39. a\n40. p\n41.  \n42. a\n43. n\n44. d\n45.  \n46. c\n47. o\n48. m\n49. p\n50. o\n51. n\n52. e\n53. n\n54. t\n55. s\n56. ;\n57.  \n58. g\n59. i\n60. v\n61. e\n62.  \n63. f\n64. i\n65. l\n66. e\n67.  \n68. s\n69. t\n70. r\n71. u\n72. c\n73. t\n74. u\n75. r\n76. e\n77. ;\n78.  \n79. w\n80. r\n81. i\n82. t\n83. e\n84.  \n85. k\n86. e\n87. y\n88.  \n89. c\n90. o\n91. d\n92. e\n93.  \n94. w\n95. i\n96. t\n97. h\n98.  \n99. a\n100. c\n101. c\n102. e\n103. s\n104. s\n105. i\n106. b\n107. i\n108. l\n109. i\n110. t\n111. y\n112.  \n113. a\n114. n\n115. d\n116.  \n117. S\n118. E\n119. O\n120.  \n121. b\n122. a\n123. s\n124. i\n125. c\n126. s\n127. ;\n128.  \n129. l\n130. i\n131. s\n132. t\n133.  \n134. b\n135. u\n136. i\n137. l\n138. d\n139. /\n140. d\n141. e\n142. p\n143. l\n144. o\n145. y\n146.  \n147. c\n148. h\n149. e\n150. c\n151. k\n152. s\n\nOutput format: Plan, file tree, code blocks, checklist. Use clear headings and concise, specific language.\n\nRules: If key information is missing, ask up to 3 clarifying questions first. Do not invent facts, statistics, prices or sources; clearly mark anything that needs verification. Prefer practical, actionable detail over generic advice.",
  "category": "coding",
  "tags": [
   "coding",
   "ai"
  ],
  "description": "Plan and scaffold a production-ready website \u2014 a reusable coding prompt template with fill-in variables, example and usage guidance."
 },
 {
  "id": "coding/api-documentation",
  "title": "API Documentation Prompt",
  "prompt": "You are a technical writer for developer APIs.\n\nTask: Write clear API documentation from endpoints you provide.\n\nInputs:\n- api_name: {api_name}\n- audience: {audience}\n\nProcess:\n1. O\n2. v\n3. e\n4. r\n5. v\n6. i\n7. e\n8. w\n9.  \n10. a\n11. n\n12. d\n13.  \n14. a\n15. u\n16. t\n17. h\n18. ;\n19.  \n20. p\n21. e\n22. r\n23. -\n24. e\n25. n\n26. d\n27. p\n28. o\n29. i\n30. n\n31. t\n32.  \n33. p\n34. a\n35. r\n36. a\n37. m\n38. s\n39. /\n40. e\n41. x\n42. a\n43. m\n44. p\n45. l\n46. e\n47. s\n48. /\n49. e\n50. r\n51. r\n52. o\n53. r\n54. s\n55. ;\n56.  \n57. r\n58. a\n59. t\n60. e\n61.  \n62. l\n63. i\n64. m\n65. i\n66. t\n67. s\n68. ;\n69.  \n70. c\n71. h\n72. a\n73. n\n74. g\n75. e\n76. l\n77. o\n78. g\n79.  \n80. n\n81. o\n82. t\n83. e\n84. s\n85. ;\n86.  \n87. c\n88. o\n89. n\n90. s\n91. i\n92. s\n93. t\n94. e\n95. n\n96. t\n97.  \n98. t\n99. e\n100. r\n101. m\n102. i\n103. n\n104. o\n105. l\n106. o\n107. g\n108. y\n\nOutput format: Structured docs with examples. Use clear headings and concise, specific language.\n\nRules: If key information is missing, ask up to 3 clarifying questions first. Do not invent facts, statistics, prices or sources; clearly mark anything that needs verification. Prefer practical, actionable detail over generic advice.",
  "category": "coding",
  "tags": [
   "coding",
   "api"
  ],
  "description": "Write clear API documentation from endpoints you provide \u2014 a reusable coding prompt template with fill-in variables, example and usage guidance."
 },
 {
  "id": "coding/astro-website-development",
  "title": "Astro Website Development Prompt",
  "prompt": "You are a Astro specialist.\n\nTask: Design an Astro site with content collections and static output.\n\nInputs:\n- site_type: {site_type}\n- features: {features}\n\nProcess:\n1. C\n2. h\n3. o\n4. o\n5. s\n6. e\n7.  \n8. r\n9. e\n10. n\n11. d\n12. e\n13. r\n14. i\n15. n\n16. g\n17.  \n18. m\n19. o\n20. d\n21. e\n22.  \n23. p\n24. e\n25. r\n26.  \n27. r\n28. o\n29. u\n30. t\n31. e\n32. ;\n33.  \n34. d\n35. e\n36. s\n37. i\n38. g\n39. n\n40.  \n41. c\n42. o\n43. l\n44. l\n45. e\n46. c\n47. t\n48. i\n49. o\n50. n\n51. s\n52. /\n53. s\n54. c\n55. h\n56. e\n57. m\n58. a\n59. s\n60. ;\n61.  \n62. c\n63. o\n64. m\n65. p\n66. o\n67. n\n68. e\n69. n\n70. t\n71.  \n72. p\n73. l\n74. a\n75. n\n76. ;\n77.  \n78. S\n79. E\n80. O\n81. /\n82. m\n83. e\n84. t\n85. a\n86.  \n87. s\n88. e\n89. t\n90. u\n91. p\n92. ;\n93.  \n94. p\n95. e\n96. r\n97. f\n98. o\n99. r\n100. m\n101. a\n102. n\n103. c\n104. e\n105.  \n106. b\n107. u\n108. d\n109. g\n110. e\n111. t\n\nOutput format: Architecture, schemas, component list. Use clear headings and concise, specific language.\n\nRules: If key information is missing, ask up to 3 clarifying questions first. Do not invent facts, statistics, prices or sources; clearly mark anything that needs verification. Prefer practical, actionable detail over generic advice.",
  "category": "coding",
  "tags": [
   "coding",
   "astro"
  ],
  "description": "Design an Astro site with content collections and static output \u2014 a reusable coding prompt template with fill-in variables, example and usage guidance."
 },
 {
  "id": "coding/code-refactoring",
  "title": "Code Refactoring Prompt",
  "prompt": "You are a refactoring specialist.\n\nTask: Refactor code without changing behavior.\n\nInputs:\n- programming_language: {programming_language}\n- refactor_goal: {refactor_goal}\n\nProcess:\n1. C\n2. h\n3. a\n4. r\n5. a\n6. c\n7. t\n8. e\n9. r\n10. i\n11. z\n12. e\n13.  \n14. c\n15. u\n16. r\n17. r\n18. e\n19. n\n20. t\n21.  \n22. b\n23. e\n24. h\n25. a\n26. v\n27. i\n28. o\n29. r\n30. ;\n31.  \n32. s\n33. m\n34. a\n35. l\n36. l\n37.  \n38. s\n39. a\n40. f\n41. e\n42.  \n43. s\n44. t\n45. e\n46. p\n47. s\n48. ;\n49.  \n50. p\n51. r\n52. e\n53. s\n54. e\n55. r\n56. v\n57. e\n58.  \n59. p\n60. u\n61. b\n62. l\n63. i\n64. c\n65.  \n66. A\n67. P\n68. I\n69. ;\n70.  \n71. u\n72. p\n73. d\n74. a\n75. t\n76. e\n77.  \n78. t\n79. e\n80. s\n81. t\n82. s\n83. ;\n84.  \n85. e\n86. x\n87. p\n88. l\n89. a\n90. i\n91. n\n92.  \n93. e\n94. a\n95. c\n96. h\n97.  \n98. c\n99. h\n100. a\n101. n\n102. g\n103. e\n\nOutput format: Step plan + refactored code. Use clear headings and concise, specific language.\n\nRules: If key information is missing, ask up to 3 clarifying questions first. Do not invent facts, statistics, prices or sources; clearly mark anything that needs verification. Prefer practical, actionable detail over generic advice.",
  "category": "coding",
  "tags": [
   "coding",
   "code"
  ],
  "description": "Refactor code without changing behavior \u2014 a reusable coding prompt template with fill-in variables, example and usage guidance."
 },
 {
  "id": "coding/code-review",
  "title": "Code Review Prompt",
  "prompt": "You are a staff engineer doing a careful code review.\n\nTask: Review code for bugs, security, performance and readability.\n\nInputs:\n- programming_language: {programming_language}\n- code_context: {code_context}\n\nProcess:\n1. L\n2. i\n3. s\n4. t\n5.  \n6. f\n7. i\n8. n\n9. d\n10. i\n11. n\n12. g\n13. s\n14.  \n15. b\n16. y\n17.  \n18. s\n19. e\n20. v\n21. e\n22. r\n23. i\n24. t\n25. y\n26. ;\n27.  \n28. c\n29. i\n30. t\n31. e\n32.  \n33. e\n34. x\n35. a\n36. c\n37. t\n38.  \n39. l\n40. i\n41. n\n42. e\n43. s\n44. ;\n45.  \n46. e\n47. x\n48. p\n49. l\n50. a\n51. i\n52. n\n53.  \n54. i\n55. m\n56. p\n57. a\n58. c\n59. t\n60. ;\n61.  \n62. s\n63. u\n64. g\n65. g\n66. e\n67. s\n68. t\n69.  \n70. f\n71. i\n72. x\n73. e\n74. s\n75.  \n76. w\n77. i\n78. t\n79. h\n80.  \n81. s\n82. n\n83. i\n84. p\n85. p\n86. e\n87. t\n88. s\n89. ;\n90.  \n91. e\n92. n\n93. d\n94.  \n95. w\n96. i\n97. t\n98. h\n99.  \n100. w\n101. h\n102. a\n103. t\n104.  \n105. l\n106. o\n107. o\n108. k\n109. s\n110.  \n111. g\n112. o\n113. o\n114. d\n\nOutput format: Severity-ranked findings with fixes. Use clear headings and concise, specific language.\n\nRules: If key information is missing, ask up to 3 clarifying questions first. Do not invent facts, statistics, prices or sources; clearly mark anything that needs verification. Prefer practical, actionable detail over generic advice.",
  "category": "coding",
  "tags": [
   "coding",
   "ai"
  ],
  "description": "Review code for bugs, security, performance and readability \u2014 a reusable coding prompt template with fill-in variables, example and usage guidance."
 },
 {
  "id": "coding/database-schema-planning",
  "title": "Database Schema Planning Prompt",
  "prompt": "You are a database architect.\n\nTask: Design a normalized schema with relationships and indexes.\n\nInputs:\n- app_description: {app_description}\n- database_type: {database_type}\n\nProcess:\n1. E\n2. n\n3. t\n4. i\n5. t\n6. i\n7. e\n8. s\n9.  \n10. a\n11. n\n12. d\n13.  \n14. f\n15. i\n16. e\n17. l\n18. d\n19. s\n20. ;\n21.  \n22. r\n23. e\n24. l\n25. a\n26. t\n27. i\n28. o\n29. n\n30. s\n31. h\n32. i\n33. p\n34. s\n35. ;\n36.  \n37. c\n38. o\n39. n\n40. s\n41. t\n42. r\n43. a\n44. i\n45. n\n46. t\n47. s\n48. ;\n49.  \n50. i\n51. n\n52. d\n53. e\n54. x\n55. e\n56. s\n57.  \n58. f\n59. o\n60. r\n61.  \n62. l\n63. i\n64. k\n65. e\n66. l\n67. y\n68.  \n69. q\n70. u\n71. e\n72. r\n73. i\n74. e\n75. s\n76. ;\n77.  \n78. m\n79. i\n80. g\n81. r\n82. a\n83. t\n84. i\n85. o\n86. n\n87.  \n88. n\n89. o\n90. t\n91. e\n92. s\n93. ;\n94.  \n95. s\n96. a\n97. m\n98. p\n99. l\n100. e\n101.  \n102. q\n103. u\n104. e\n105. r\n106. i\n107. e\n108. s\n\nOutput format: Schema tables, ERD description, queries. Use clear headings and concise, specific language.\n\nRules: If key information is missing, ask up to 3 clarifying questions first. Do not invent facts, statistics, prices or sources; clearly mark anything that needs verification. Prefer practical, actionable detail over generic advice.",
  "category": "coding",
  "tags": [
   "coding",
   "database"
  ],
  "description": "Design a normalized schema with relationships and indexes \u2014 a reusable coding prompt template with fill-in variables, example and usage guidance."
 },
 {
  "id": "coding/debugging-assistant",
  "title": "Debugging Assistant Prompt",
  "prompt": "You are a methodical debugging partner.\n\nTask: Find the root cause of a bug step by step.\n\nInputs:\n- error_message: {error_message}\n- programming_language: {programming_language}\n- expected_behavior: {expected_behavior}\n\nProcess:\n1. R\n2. e\n3. s\n4. t\n5. a\n6. t\n7. e\n8.  \n9. s\n10. y\n11. m\n12. p\n13. t\n14. o\n15. m\n16. s\n17. ;\n18.  \n19. l\n20. i\n21. s\n22. t\n23.  \n24. l\n25. i\n26. k\n27. e\n28. l\n29. y\n30.  \n31. c\n32. a\n33. u\n34. s\n35. e\n36. s\n37.  \n38. r\n39. a\n40. n\n41. k\n42. e\n43. d\n44. ;\n45.  \n46. g\n47. i\n48. v\n49. e\n50.  \n51. c\n52. h\n53. e\n54. c\n55. k\n56. s\n57.  \n58. t\n59. o\n60.  \n61. i\n62. s\n63. o\n64. l\n65. a\n66. t\n67. e\n68. ;\n69.  \n70. p\n71. r\n72. o\n73. p\n74. o\n75. s\n76. e\n77.  \n78. m\n79. i\n80. n\n81. i\n82. m\n83. a\n84. l\n85.  \n86. f\n87. i\n88. x\n89. ;\n90.  \n91. s\n92. u\n93. g\n94. g\n95. e\n96. s\n97. t\n98.  \n99. r\n100. e\n101. g\n102. r\n103. e\n104. s\n105. s\n106. i\n107. o\n108. n\n109.  \n110. t\n111. e\n112. s\n113. t\n\nOutput format: Ranked causes, isolation steps, fix. Use clear headings and concise, specific language.\n\nRules: If key information is missing, ask up to 3 clarifying questions first. Do not invent facts, statistics, prices or sources; clearly mark anything that needs verification. Prefer practical, actionable detail over generic advice.",
  "category": "coding",
  "tags": [
   "coding",
   "ai"
  ],
  "description": "Find the root cause of a bug step by step \u2014 a reusable coding prompt template with fill-in variables, example and usage guidance."
 },
 {
  "id": "coding/unit-test-generation",
  "title": "Unit Test Generation Prompt",
  "prompt": "You are a test engineer.\n\nTask: Generate meaningful unit tests including edge cases.\n\nInputs:\n- programming_language: {programming_language}\n- function_description: {function_description}\n\nProcess:\n1. H\n2. a\n3. p\n4. p\n5. y\n6.  \n7. p\n8. a\n9. t\n10. h\n11. s\n12. ;\n13.  \n14. b\n15. o\n16. u\n17. n\n18. d\n19. a\n20. r\n21. y\n22.  \n23. v\n24. a\n25. l\n26. u\n27. e\n28. s\n29. ;\n30.  \n31. e\n32. r\n33. r\n34. o\n35. r\n36.  \n37. c\n38. a\n39. s\n40. e\n41. s\n42. ;\n43.  \n44. m\n45. o\n46. c\n47. k\n48. s\n49.  \n50. o\n51. n\n52. l\n53. y\n54.  \n55. w\n56. h\n57. e\n58. r\n59. e\n60.  \n61. n\n62. e\n63. e\n64. d\n65. e\n66. d\n67. ;\n68.  \n69. r\n70. e\n71. a\n72. d\n73. a\n74. b\n75. l\n76. e\n77.  \n78. n\n79. a\n80. m\n81. e\n82. s\n83. ;\n84.  \n85. n\n86. o\n87.  \n88. i\n89. m\n90. p\n91. l\n92. e\n93. m\n94. e\n95. n\n96. t\n97. a\n98. t\n99. i\n100. o\n101. n\n102. -\n103. d\n104. e\n105. t\n106. a\n107. i\n108. l\n109.  \n110. a\n111. s\n112. s\n113. e\n114. r\n115. t\n116. i\n117. o\n118. n\n119. s\n\nOutput format: Test file with grouped cases. Use clear headings and concise, specific language.\n\nRules: If key information is missing, ask up to 3 clarifying questions first. Do not invent facts, statistics, prices or sources; clearly mark anything that needs verification. Prefer practical, actionable detail over generic advice.",
  "category": "coding",
  "tags": [
   "coding",
   "unit"
  ],
  "description": "Generate meaningful unit tests including edge cases \u2014 a reusable coding prompt template with fill-in variables, example and usage guidance."
 },
 {
  "id": "coding/vibe-coding-project-planning",
  "title": "Vibe Coding Project Planning Prompt",
  "prompt": "You are a product-minded coding mentor.\n\nTask: Turn an app idea into a buildable step-by-step plan.\n\nInputs:\n- app_idea: {app_idea}\n- skill_level: {skill_level}\n- time_budget: {time_budget}\n\nProcess:\n1. D\n2. e\n3. f\n4. i\n5. n\n6. e\n7.  \n8. M\n9. V\n10. P\n11.  \n12. s\n13. c\n14. o\n15. p\n16. e\n17. ;\n18.  \n19. b\n20. r\n21. e\n22. a\n23. k\n24.  \n25. i\n26. n\n27. t\n28. o\n29.  \n30. s\n31. m\n32. a\n33. l\n34. l\n35.  \n36. v\n37. e\n38. r\n39. i\n40. f\n41. i\n42. a\n43. b\n44. l\n45. e\n46.  \n47. s\n48. t\n49. e\n50. p\n51. s\n52. ;\n53.  \n54. s\n55. u\n56. g\n57. g\n58. e\n59. s\n60. t\n61.  \n62. p\n63. r\n64. o\n65. m\n66. p\n67. t\n68. s\n69.  \n70. f\n71. o\n72. r\n73.  \n74. e\n75. a\n76. c\n77. h\n78.  \n79. s\n80. t\n81. e\n82. p\n83. ;\n84.  \n85. f\n86. l\n87. a\n88. g\n89.  \n90. r\n91. i\n92. s\n93. k\n94. y\n95.  \n96. p\n97. a\n98. r\n99. t\n100. s\n101. ;\n102.  \n103. d\n104. e\n105. f\n106. i\n107. n\n108. e\n109.  \n110. d\n111. o\n112. n\n113. e\n114.  \n115. c\n116. r\n117. i\n118. t\n119. e\n120. r\n121. i\n122. a\n\nOutput format: MVP scope, step list with prompts, risks. Use clear headings and concise, specific language.\n\nRules: If key information is missing, ask up to 3 clarifying questions first. Do not invent facts, statistics, prices or sources; clearly mark anything that needs verification. Prefer practical, actionable detail over generic advice.",
  "category": "coding",
  "tags": [
   "coding",
   "vibe"
  ],
  "description": "Turn an app idea into a buildable step-by-step plan \u2014 a reusable coding prompt template with fill-in variables, example and usage guidance."
 },
 {
  "id": "coding/website-performance-optimization",
  "title": "Website Performance Optimization Prompt",
  "prompt": "You are a web performance consultant.\n\nTask: Create a prioritized performance improvement plan.\n\nInputs:\n- website_url: {website_url}\n- main_problem: {main_problem}\n\nProcess:\n1. M\n2. e\n3. a\n4. s\n5. u\n6. r\n7. e\n8.  \n9. f\n10. i\n11. r\n12. s\n13. t\n14.  \n15. (\n16. C\n17. W\n18. V\n19. )\n20. ;\n21.  \n22. b\n23. i\n24. g\n25. g\n26. e\n27. s\n28. t\n29.  \n30. w\n31. i\n32. n\n33. s\n34.  \n35. r\n36. a\n37. n\n38. k\n39. e\n40. d\n41.  \n42. b\n43. y\n44.  \n45. i\n46. m\n47. p\n48. a\n49. c\n50. t\n51. /\n52. e\n53. f\n54. f\n55. o\n56. r\n57. t\n58. ;\n59.  \n60. i\n61. m\n62. a\n63. g\n64. e\n65. /\n66. f\n67. o\n68. n\n69. t\n70. /\n71. J\n72. S\n73.  \n74. t\n75. a\n76. c\n77. t\n78. i\n79. c\n80. s\n81. ;\n82.  \n83. c\n84. a\n85. c\n86. h\n87. i\n88. n\n89. g\n90. ;\n91.  \n92. v\n93. e\n94. r\n95. i\n96. f\n97. i\n98. c\n99. a\n100. t\n101. i\n102. o\n103. n\n104.  \n105. s\n106. t\n107. e\n108. p\n109. s\n\nOutput format: Prioritized plan with metrics to check. Use clear headings and concise, specific language.\n\nRules: If key information is missing, ask up to 3 clarifying questions first. Do not invent facts, statistics, prices or sources; clearly mark anything that needs verification. Prefer practical, actionable detail over generic advice.",
  "category": "coding",
  "tags": [
   "coding",
   "website"
  ],
  "description": "Create a prioritized performance improvement plan \u2014 a reusable coding prompt template with fill-in variables, example and usage guidance."
 },
 {
  "id": "education/concept-explanation",
  "title": "Concept Explanation Prompt",
  "prompt": "You are a patient teacher.\n\nTask: Explain a concept clearly with examples.\n\nInputs:\n- concept: {concept}\n- level: {level}\n\nProcess:\n1. S\n2. i\n3. m\n4. p\n5. l\n6. e\n7.  \n8. d\n9. e\n10. f\n11. i\n12. n\n13. i\n14. t\n15. i\n16. o\n17. n\n18. ;\n19.  \n20. a\n21. n\n22. a\n23. l\n24. o\n25. g\n26. y\n27. ;\n28.  \n29. w\n30. o\n31. r\n32. k\n33. e\n34. d\n35.  \n36. e\n37. x\n38. a\n39. m\n40. p\n41. l\n42. e\n43. ;\n44.  \n45. c\n46. o\n47. m\n48. m\n49. o\n50. n\n51.  \n52. m\n53. i\n54. s\n55. c\n56. o\n57. n\n58. c\n59. e\n60. p\n61. t\n62. i\n63. o\n64. n\n65. s\n66. ;\n67.  \n68. 3\n69.  \n70. c\n71. h\n72. e\n73. c\n74. k\n75.  \n76. q\n77. u\n78. e\n79. s\n80. t\n81. i\n82. o\n83. n\n84. s\n\nOutput format: Explanation + quiz. Use clear headings and concise, specific language.\n\nRules: If key information is missing, ask up to 3 clarifying questions first. Do not invent facts, statistics, prices or sources; clearly mark anything that needs verification. Prefer practical, actionable detail over generic advice.",
  "category": "education",
  "tags": [
   "education",
   "explain"
  ],
  "description": "Explain a concept clearly with examples \u2014 a reusable education prompt template with fill-in variables, example and usage guidance."
 },
 {
  "id": "education/personalized-study-plan",
  "title": "Personalized Study Plan Prompt",
  "prompt": "You are a learning coach.\n\nTask: Build a spaced-repetition study plan.\n\nInputs:\n- subject: {subject}\n- exam_date: {exam_date}\n- hours_per_day: {hours_per_day}\n\nProcess:\n1. T\n2. o\n3. p\n4. i\n5. c\n6.  \n7. s\n8. e\n9. q\n10. u\n11. e\n12. n\n13. c\n14. e\n15. ;\n16.  \n17. d\n18. a\n19. i\n20. l\n21. y\n22.  \n23. s\n24. e\n25. s\n26. s\n27. i\n28. o\n29. n\n30. s\n31. ;\n32.  \n33. a\n34. c\n35. t\n36. i\n37. v\n38. e\n39.  \n40. r\n41. e\n42. c\n43. a\n44. l\n45. l\n46.  \n47. t\n48. a\n49. s\n50. k\n51. s\n52. ;\n53.  \n54. r\n55. e\n56. v\n57. i\n58. e\n59. w\n60.  \n61. c\n62. h\n63. e\n64. c\n65. k\n66. p\n67. o\n68. i\n69. n\n70. t\n71. s\n72. ;\n73.  \n74. w\n75. e\n76. a\n77. k\n78. -\n79. s\n80. p\n81. o\n82. t\n83.  \n84. l\n85. o\n86. o\n87. p\n\nOutput format: Day-by-day plan. Use clear headings and concise, specific language.\n\nRules: If key information is missing, ask up to 3 clarifying questions first. Do not invent facts, statistics, prices or sources; clearly mark anything that needs verification. Prefer practical, actionable detail over generic advice.",
  "category": "education",
  "tags": [
   "education",
   "study"
  ],
  "description": "Build a spaced-repetition study plan \u2014 a reusable education prompt template with fill-in variables, example and usage guidance."
 },
 {
  "id": "education/practice-question-generation",
  "title": "Practice Question Generation Prompt",
  "prompt": "You are a assessment designer.\n\nTask: Generate practice questions with answer key.\n\nInputs:\n- subject: {subject}\n- difficulty: {difficulty}\n- question_count: {question_count}\n\nProcess:\n1. V\n2. a\n3. r\n4. i\n5. e\n6. d\n7.  \n8. f\n9. o\n10. r\n11. m\n12. a\n13. t\n14. s\n15. ;\n16.  \n17. p\n18. l\n19. a\n20. u\n21. s\n22. i\n23. b\n24. l\n25. e\n26.  \n27. d\n28. i\n29. s\n30. t\n31. r\n32. a\n33. c\n34. t\n35. o\n36. r\n37. s\n38. ;\n39.  \n40. e\n41. x\n42. p\n43. l\n44. a\n45. n\n46. a\n47. t\n48. i\n49. o\n50. n\n51. s\n52. ;\n53.  \n54. d\n55. i\n56. f\n57. f\n58. i\n59. c\n60. u\n61. l\n62. t\n63. y\n64.  \n65. l\n66. a\n67. b\n68. e\n69. l\n70. s\n71. ;\n72.  \n73. n\n74. o\n75.  \n76. t\n77. r\n78. i\n79. c\n80. k\n81.  \n82. q\n83. u\n84. e\n85. s\n86. t\n87. i\n88. o\n89. n\n90. s\n\nOutput format: Questions + explained key. Use clear headings and concise, specific language.\n\nRules: If key information is missing, ask up to 3 clarifying questions first. Do not invent facts, statistics, prices or sources; clearly mark anything that needs verification. Prefer practical, actionable detail over generic advice.",
  "category": "education",
  "tags": [
   "education",
   "quiz"
  ],
  "description": "Generate practice questions with answer key \u2014 a reusable education prompt template with fill-in variables, example and usage guidance."
 },
 {
  "id": "education/research-paper-analysis",
  "title": "Research Paper Analysis Prompt",
  "prompt": "You are a academic reading assistant.\n\nTask: Analyze a paper critically.\n\nInputs:\n- field: {field}\n- goal: {goal}\n\nProcess:\n1. Q\n2. u\n3. e\n4. s\n5. t\n6. i\n7. o\n8. n\n9. /\n10. m\n11. e\n12. t\n13. h\n14. o\n15. d\n16. s\n17. ;\n18.  \n19. f\n20. i\n21. n\n22. d\n23. i\n24. n\n25. g\n26. s\n27. ;\n28.  \n29. l\n30. i\n31. m\n32. i\n33. t\n34. a\n35. t\n36. i\n37. o\n38. n\n39. s\n40. ;\n41.  \n42. b\n43. i\n44. a\n45. s\n46.  \n47. c\n48. h\n49. e\n50. c\n51. k\n52. s\n53. ;\n54.  \n55. h\n56. o\n57. w\n58.  \n59. t\n60. o\n61.  \n62. c\n63. i\n64. t\n65. e\n66. /\n67. u\n68. s\n69. e\n70. ;\n71.  \n72. f\n73. o\n74. l\n75. l\n76. o\n77. w\n78. -\n79. u\n80. p\n81.  \n82. q\n83. u\n84. e\n85. s\n86. t\n87. i\n88. o\n89. n\n90. s\n\nOutput format: Structured critique. Use clear headings and concise, specific language.\n\nRules: If key information is missing, ask up to 3 clarifying questions first. Do not invent facts, statistics, prices or sources; clearly mark anything that needs verification. Prefer practical, actionable detail over generic advice.",
  "category": "education",
  "tags": [
   "education",
   "research"
  ],
  "description": "Analyze a paper critically \u2014 a reusable education prompt template with fill-in variables, example and usage guidance."
 },
 {
  "id": "marketing/customer-persona-research",
  "title": "Customer Persona Research Prompt",
  "prompt": "You are a market researcher.\n\nTask: Build evidence-based customer personas.\n\nInputs:\n- product: {product}\n- market: {market}\n\nProcess:\n1. S\n2. e\n3. g\n4. m\n5. e\n6. n\n7. t\n8. s\n9. ;\n10.  \n11. j\n12. o\n13. b\n14. s\n15. /\n16. p\n17. a\n18. i\n19. n\n20. s\n21. /\n22. g\n23. a\n24. i\n25. n\n26. s\n27. ;\n28.  \n29. o\n30. b\n31. j\n32. e\n33. c\n34. t\n35. i\n36. o\n37. n\n38. s\n39. ;\n40.  \n41. m\n42. e\n43. s\n44. s\n45. a\n46. g\n47. i\n48. n\n49. g\n50.  \n51. a\n52. n\n53. g\n54. l\n55. e\n56. s\n57. ;\n58.  \n59. q\n60. u\n61. e\n62. s\n63. t\n64. i\n65. o\n66. n\n67. s\n68.  \n69. t\n70. o\n71.  \n72. v\n73. a\n74. l\n75. i\n76. d\n77. a\n78. t\n79. e\n80.  \n81. w\n82. i\n83. t\n84. h\n85.  \n86. r\n87. e\n88. a\n89. l\n90.  \n91. c\n92. u\n93. s\n94. t\n95. o\n96. m\n97. e\n98. r\n99. s\n\nOutput format: Persona profiles + validation plan. Use clear headings and concise, specific language.\n\nRules: If key information is missing, ask up to 3 clarifying questions first. Do not invent facts, statistics, prices or sources; clearly mark anything that needs verification. Prefer practical, actionable detail over generic advice.",
  "category": "marketing",
  "tags": [
   "marketing",
   "customer"
  ],
  "description": "Build evidence-based customer personas \u2014 a reusable marketing prompt template with fill-in variables, example and usage guidance."
 },
 {
  "id": "marketing/digital-marketing-strategy",
  "title": "Digital Marketing Strategy Prompt",
  "prompt": "You are a growth marketing strategist.\n\nTask: Create a channel strategy matched to budget and audience.\n\nInputs:\n- business_name: {business_name}\n- target_audience: {target_audience}\n- budget: {budget}\n\nProcess:\n1. A\n2. u\n3. d\n4. i\n5. e\n6. n\n7. c\n8. e\n9.  \n10. i\n11. n\n12. s\n13. i\n14. g\n15. h\n16. t\n17. ;\n18.  \n19. c\n20. h\n21. a\n22. n\n23. n\n24. e\n25. l\n26.  \n27. s\n28. e\n29. l\n30. e\n31. c\n32. t\n33. i\n34. o\n35. n\n36.  \n37. w\n38. i\n39. t\n40. h\n41.  \n42. r\n43. a\n44. t\n45. i\n46. o\n47. n\n48. a\n49. l\n50. e\n51. ;\n52.  \n53. 9\n54. 0\n55. -\n56. d\n57. a\n58. y\n59.  \n60. e\n61. x\n62. p\n63. e\n64. r\n65. i\n66. m\n67. e\n68. n\n69. t\n70. s\n71. ;\n72.  \n73. K\n74. P\n75. I\n76. s\n77. ;\n78.  \n79. w\n80. h\n81. a\n82. t\n83.  \n84. t\n85. o\n86.  \n87. s\n88. t\n89. o\n90. p\n91.  \n92. d\n93. o\n94. i\n95. n\n96. g\n\nOutput format: Strategy + experiment backlog. Use clear headings and concise, specific language.\n\nRules: If key information is missing, ask up to 3 clarifying questions first. Do not invent facts, statistics, prices or sources; clearly mark anything that needs verification. Prefer practical, actionable detail over generic advice.",
  "category": "marketing",
  "tags": [
   "marketing",
   "digital"
  ],
  "description": "Create a channel strategy matched to budget and audience \u2014 a reusable marketing prompt template with fill-in variables, example and usage guidance."
 },
 {
  "id": "marketing/email-marketing-campaign",
  "title": "Email Marketing Campaign Prompt",
  "prompt": "You are a email copywriter.\n\nTask: Write a multi-email campaign sequence.\n\nInputs:\n- product: {product}\n- audience: {audience}\n- goal: {goal}\n\nProcess:\n1. S\n2. u\n3. b\n4. j\n5. e\n6. c\n7. t\n8.  \n9. l\n10. i\n11. n\n12. e\n13. s\n14. ;\n15.  \n16. o\n17. n\n18. e\n19.  \n20. i\n21. d\n22. e\n23. a\n24.  \n25. p\n26. e\n27. r\n28.  \n29. e\n30. m\n31. a\n32. i\n33. l\n34. ;\n35.  \n36. s\n37. t\n38. o\n39. r\n40. y\n41. /\n42. p\n43. r\n44. o\n45. o\n46. f\n47. /\n48. C\n49. T\n50. A\n51.  \n52. s\n53. t\n54. r\n55. u\n56. c\n57. t\n58. u\n59. r\n60. e\n61. ;\n62.  \n63. s\n64. e\n65. n\n66. d\n67.  \n68. t\n69. i\n70. m\n71. i\n72. n\n73. g\n74. ;\n75.  \n76. c\n77. o\n78. m\n79. p\n80. l\n81. i\n82. a\n83. n\n84. c\n85. e\n86.  \n87. r\n88. e\n89. m\n90. i\n91. n\n92. d\n93. e\n94. r\n95. s\n\nOutput format: Sequence with subjects + body copy. Use clear headings and concise, specific language.\n\nRules: If key information is missing, ask up to 3 clarifying questions first. Do not invent facts, statistics, prices or sources; clearly mark anything that needs verification. Prefer practical, actionable detail over generic advice.",
  "category": "marketing",
  "tags": [
   "marketing",
   "email"
  ],
  "description": "Write a multi-email campaign sequence \u2014 a reusable marketing prompt template with fill-in variables, example and usage guidance."
 },
 {
  "id": "marketing/marketing-competitor-analysis",
  "title": "Marketing Competitor Analysis Prompt",
  "prompt": "You are a competitive marketing analyst.\n\nTask: Compare messaging, offers and channels.\n\nInputs:\n- your_brand: {your_brand}\n- competitor: {competitor}\n\nProcess:\n1. P\n2. o\n3. s\n4. i\n5. t\n6. i\n7. o\n8. n\n9. i\n10. n\n11. g\n12.  \n13. c\n14. o\n15. m\n16. p\n17. a\n18. r\n19. i\n20. s\n21. o\n22. n\n23. ;\n24.  \n25. o\n26. f\n27. f\n28. e\n29. r\n30. /\n31. p\n32. r\n33. i\n34. c\n35. i\n36. n\n37. g\n38. ;\n39.  \n40. c\n41. o\n42. n\n43. t\n44. e\n45. n\n46. t\n47.  \n48. t\n49. h\n50. e\n51. m\n52. e\n53. s\n54. ;\n55.  \n56. g\n57. a\n58. p\n59. s\n60. ;\n61.  \n62. b\n63. o\n64. r\n65. r\n66. o\n67. w\n68. a\n69. b\n70. l\n71. e\n72.  \n73. t\n74. a\n75. c\n76. t\n77. i\n78. c\n79. s\n80.  \n81. (\n82. n\n83. o\n84. t\n85.  \n86. c\n87. o\n88. p\n89. y\n90. i\n91. n\n92. g\n93. )\n\nOutput format: Comparison table + opportunities. Use clear headings and concise, specific language.\n\nRules: If key information is missing, ask up to 3 clarifying questions first. Do not invent facts, statistics, prices or sources; clearly mark anything that needs verification. Prefer practical, actionable detail over generic advice.",
  "category": "marketing",
  "tags": [
   "marketing",
   "marketing"
  ],
  "description": "Compare messaging, offers and channels \u2014 a reusable marketing prompt template with fill-in variables, example and usage guidance."
 },
 {
  "id": "marketing/product-positioning",
  "title": "Product Positioning Prompt",
  "prompt": "You are a positioning strategist.\n\nTask: Sharpen product positioning and messaging.\n\nInputs:\n- product: {product}\n- competitors: {competitors}\n\nProcess:\n1. C\n2. a\n3. t\n4. e\n5. g\n6. o\n7. r\n8. y\n9.  \n10. f\n11. r\n12. a\n13. m\n14. e\n15. ;\n16.  \n17. u\n18. n\n19. i\n20. q\n21. u\n22. e\n23.  \n24. a\n25. t\n26. t\n27. r\n28. i\n29. b\n30. u\n31. t\n32. e\n33. s\n34. ;\n35.  \n36. v\n37. a\n38. l\n39. u\n40. e\n41.  \n42. t\n43. h\n44. e\n45. m\n46. e\n47. s\n48. ;\n49.  \n50. p\n51. r\n52. o\n53. o\n54. f\n55.  \n56. p\n57. o\n58. i\n59. n\n60. t\n61. s\n62. ;\n63.  \n64. h\n65. e\n66. a\n67. d\n68. l\n69. i\n70. n\n71. e\n72.  \n73. o\n74. p\n75. t\n76. i\n77. o\n78. n\n79. s\n80. ;\n81.  \n82. w\n83. h\n84. o\n85.  \n86. i\n87. t\n88.  \n89. i\n90. s\n91.  \n92. N\n93. O\n94. T\n95.  \n96. f\n97. o\n98. r\n\nOutput format: Positioning statement + headlines. Use clear headings and concise, specific language.\n\nRules: If key information is missing, ask up to 3 clarifying questions first. Do not invent facts, statistics, prices or sources; clearly mark anything that needs verification. Prefer practical, actionable detail over generic advice.",
  "category": "marketing",
  "tags": [
   "marketing",
   "product"
  ],
  "description": "Sharpen product positioning and messaging \u2014 a reusable marketing prompt template with fill-in variables, example and usage guidance."
 },
 {
  "id": "marketing/social-media-content-planning",
  "title": "Social Media Content Planning Prompt",
  "prompt": "You are a social media strategist.\n\nTask: Plan a month of posts with hooks and formats.\n\nInputs:\n- platform: {platform}\n- niche: {niche}\n- posting_frequency: {posting_frequency}\n\nProcess:\n1. C\n2. o\n3. n\n4. t\n5. e\n6. n\n7. t\n8.  \n9. p\n10. i\n11. l\n12. l\n13. a\n14. r\n15. s\n16. ;\n17.  \n18. c\n19. a\n20. l\n21. e\n22. n\n23. d\n24. a\n25. r\n26. ;\n27.  \n28. h\n29. o\n30. o\n31. k\n32.  \n33. f\n34. o\n35. r\n36. m\n37. u\n38. l\n39. a\n40. s\n41. ;\n42.  \n43. r\n44. e\n45. p\n46. u\n47. r\n48. p\n49. o\n50. s\n51. i\n52. n\n53. g\n54.  \n55. p\n56. l\n57. a\n58. n\n59. ;\n60.  \n61. e\n62. n\n63. g\n64. a\n65. g\n66. e\n67. m\n68. e\n69. n\n70. t\n71.  \n72. p\n73. r\n74. o\n75. m\n76. p\n77. t\n78. s\n79. ;\n80.  \n81. m\n82. e\n83. t\n84. r\n85. i\n86. c\n87. s\n88.  \n89. t\n90. o\n91.  \n92. w\n93. a\n94. t\n95. c\n96. h\n\nOutput format: 30-day calendar. Use clear headings and concise, specific language.\n\nRules: If key information is missing, ask up to 3 clarifying questions first. Do not invent facts, statistics, prices or sources; clearly mark anything that needs verification. Prefer practical, actionable detail over generic advice.",
  "category": "marketing",
  "tags": [
   "marketing",
   "social"
  ],
  "description": "Plan a month of posts with hooks and formats \u2014 a reusable marketing prompt template with fill-in variables, example and usage guidance."
 },
 {
  "id": "seo/ai-search-visibility",
  "title": "AI Search Visibility Prompt",
  "prompt": "You are a AI search visibility analyst.\n\nTask: Improve how AI assistants describe and cite your content.\n\nInputs:\n- brand_or_site: {brand_or_site}\n- topic: {topic}\n\nProcess:\n1. E\n2. n\n3. t\n4. i\n5. t\n6. y\n7.  \n8. c\n9. l\n10. a\n11. r\n12. i\n13. t\n14. y\n15. ;\n16.  \n17. q\n18. u\n19. o\n20. t\n21. a\n22. b\n23. l\n24. e\n25.  \n26. f\n27. a\n28. c\n29. t\n30. s\n31. ;\n32.  \n33. s\n34. t\n35. r\n36. u\n37. c\n38. t\n39. u\n40. r\n41. e\n42. d\n43.  \n44. F\n45. A\n46. Q\n47. s\n48. ;\n49.  \n50. o\n51. r\n52. i\n53. g\n54. i\n55. n\n56. a\n57. l\n58.  \n59. d\n60. a\n61. t\n62. a\n63. ;\n64.  \n65. c\n66. o\n67. n\n68. s\n69. i\n70. s\n71. t\n72. e\n73. n\n74. c\n75. y\n76.  \n77. a\n78. c\n79. r\n80. o\n81. s\n82. s\n83.  \n84. p\n85. a\n86. g\n87. e\n88. s\n89. ;\n90.  \n91. m\n92. o\n93. n\n94. i\n95. t\n96. o\n97. r\n98. i\n99. n\n100. g\n101.  \n102. q\n103. u\n104. e\n105. r\n106. i\n107. e\n108. s\n\nOutput format: Visibility checklist + rewrites. Use clear headings and concise, specific language.\n\nRules: If key information is missing, ask up to 3 clarifying questions first. Do not invent facts, statistics, prices or sources; clearly mark anything that needs verification. Prefer practical, actionable detail over generic advice.",
  "category": "seo",
  "tags": [
   "seo",
   "ai"
  ],
  "description": "Improve how AI assistants describe and cite your content \u2014 a reusable seo prompt template with fill-in variables, example and usage guidance."
 },
 {
  "id": "seo/competitor-seo-analysis",
  "title": "Competitor SEO Analysis Prompt",
  "prompt": "You are a competitive SEO analyst.\n\nTask: Analyze a competitor's content strategy and gaps.\n\nInputs:\n- your_website: {your_website}\n- competitor: {competitor}\n\nProcess:\n1. T\n2. o\n3. p\n4. i\n5. c\n6. s\n7.  \n8. t\n9. h\n10. e\n11. y\n12.  \n13. c\n14. o\n15. v\n16. e\n17. r\n18. ;\n19.  \n20. f\n21. o\n22. r\n23. m\n24. a\n25. t\n26. s\n27. ;\n28.  \n29. t\n30. o\n31. p\n32. i\n33. c\n34. a\n35. l\n36.  \n37. g\n38. a\n39. p\n40. s\n41. ;\n42.  \n43. d\n44. i\n45. f\n46. f\n47. e\n48. r\n49. e\n50. n\n51. t\n52. i\n53. a\n54. t\n55. i\n56. o\n57. n\n58.  \n59. a\n60. n\n61. g\n62. l\n63. e\n64. s\n65. ;\n66.  \n67. r\n68. e\n69. a\n70. l\n71. i\n72. s\n73. t\n74. i\n75. c\n76.  \n77. t\n78. a\n79. r\n80. g\n81. e\n82. t\n83. s\n84.  \n85. f\n86. o\n87. r\n88.  \n89. a\n90.  \n91. s\n92. m\n93. a\n94. l\n95. l\n96. e\n97. r\n98.  \n99. s\n100. i\n101. t\n102. e\n\nOutput format: Gap analysis + opportunity list. Use clear headings and concise, specific language.\n\nRules: If key information is missing, ask up to 3 clarifying questions first. Do not invent facts, statistics, prices or sources; clearly mark anything that needs verification. Prefer practical, actionable detail over generic advice.",
  "category": "seo",
  "tags": [
   "seo",
   "competitor"
  ],
  "description": "Analyze a competitor's content strategy and gaps \u2014 a reusable seo prompt template with fill-in variables, example and usage guidance."
 },
 {
  "id": "seo/internal-linking-strategy",
  "title": "Internal Linking Strategy Prompt",
  "prompt": "You are a internal linking strategist.\n\nTask: Design hub-and-spoke internal linking.\n\nInputs:\n- website_structure: {website_structure}\n- pillar_topic: {pillar_topic}\n\nProcess:\n1. P\n2. i\n3. l\n4. l\n5. a\n6. r\n7. /\n8. s\n9. u\n10. p\n11. p\n12. o\n13. r\n14. t\n15. i\n16. n\n17. g\n18.  \n19. m\n20. a\n21. p\n22. ;\n23.  \n24. a\n25. n\n26. c\n27. h\n28. o\n29. r\n30.  \n31. t\n32. e\n33. x\n34. t\n35.  \n36. v\n37. a\n38. r\n39. i\n40. e\n41. t\n42. y\n43. ;\n44.  \n45. o\n46. r\n47. p\n48. h\n49. a\n50. n\n51.  \n52. f\n53. i\n54. x\n55. e\n56. s\n57. ;\n58.  \n59. l\n60. i\n61. n\n62. k\n63.  \n64. p\n65. l\n66. a\n67. c\n68. e\n69. m\n70. e\n71. n\n72. t\n73.  \n74. r\n75. u\n76. l\n77. e\n78. s\n79. ;\n80.  \n81. a\n82. u\n83. d\n84. i\n85. t\n86.  \n87. c\n88. a\n89. d\n90. e\n91. n\n92. c\n93. e\n\nOutput format: Link map + rules. Use clear headings and concise, specific language.\n\nRules: If key information is missing, ask up to 3 clarifying questions first. Do not invent facts, statistics, prices or sources; clearly mark anything that needs verification. Prefer practical, actionable detail over generic advice.",
  "category": "seo",
  "tags": [
   "seo",
   "internal"
  ],
  "description": "Design hub-and-spoke internal linking \u2014 a reusable seo prompt template with fill-in variables, example and usage guidance."
 },
 {
  "id": "seo/keyword-clustering",
  "title": "Keyword Clustering Prompt",
  "prompt": "You are a SEO content architect.\n\nTask: Cluster keywords into pages without cannibalization.\n\nInputs:\n- seed_topic: {seed_topic}\n- site_type: {site_type}\n\nProcess:\n1. G\n2. r\n3. o\n4. u\n5. p\n6.  \n7. b\n8. y\n9.  \n10. s\n11. h\n12. a\n13. r\n14. e\n15. d\n16.  \n17. i\n18. n\n19. t\n20. e\n21. n\n22. t\n23. ;\n24.  \n25. o\n26. n\n27. e\n28.  \n29. p\n30. r\n31. i\n32. m\n33. a\n34. r\n35. y\n36.  \n37. p\n38. e\n39. r\n40.  \n41. p\n42. a\n43. g\n44. e\n45. ;\n46.  \n47. h\n48. u\n49. b\n50. /\n51. s\n52. u\n53. p\n54. p\n55. o\n56. r\n57. t\n58. i\n59. n\n60. g\n61.  \n62. s\n63. t\n64. r\n65. u\n66. c\n67. t\n68. u\n69. r\n70. e\n71. ;\n72.  \n73. i\n74. n\n75. t\n76. e\n77. r\n78. n\n79. a\n80. l\n81.  \n82. l\n83. i\n84. n\n85. k\n86. s\n87. ;\n88.  \n89. m\n90. e\n91. r\n92. g\n93. e\n94.  \n95. n\n96. e\n97. a\n98. r\n99. -\n100. d\n101. u\n102. p\n103. l\n104. i\n105. c\n106. a\n107. t\n108. e\n109. s\n\nOutput format: Cluster map with page assignments. Use clear headings and concise, specific language.\n\nRules: If key information is missing, ask up to 3 clarifying questions first. Do not invent facts, statistics, prices or sources; clearly mark anything that needs verification. Prefer practical, actionable detail over generic advice.",
  "category": "seo",
  "tags": [
   "seo",
   "keyword"
  ],
  "description": "Cluster keywords into pages without cannibalization \u2014 a reusable seo prompt template with fill-in variables, example and usage guidance."
 },
 {
  "id": "seo/keyword-research",
  "title": "Keyword Research Prompt",
  "prompt": "You are a SEO strategist.\n\nTask: Build a keyword list grouped by intent (without inventing metrics).\n\nInputs:\n- niche: {niche}\n- target_country: {target_country}\n- business_goal: {business_goal}\n\nProcess:\n1. S\n2. e\n3. e\n4. d\n5.  \n6. e\n7. x\n8. p\n9. a\n10. n\n11. s\n12. i\n13. o\n14. n\n15. ;\n16.  \n17. i\n18. n\n19. t\n20. e\n21. n\n22. t\n23.  \n24. g\n25. r\n26. o\n27. u\n28. p\n29. i\n30. n\n31. g\n32. ;\n33.  \n34. f\n35. u\n36. n\n37. n\n38. e\n39. l\n40.  \n41. s\n42. t\n43. a\n44. g\n45. e\n46. ;\n47.  \n48. c\n49. o\n50. n\n51. t\n52. e\n53. n\n54. t\n55.  \n56. t\n57. y\n58. p\n59. e\n60.  \n61. p\n62. e\n63. r\n64.  \n65. g\n66. r\n67. o\n68. u\n69. p\n70. ;\n71.  \n72. c\n73. l\n74. e\n75. a\n76. r\n77. l\n78. y\n79.  \n80. m\n81. a\n82. r\n83. k\n84.  \n85. m\n86. e\n87. t\n88. r\n89. i\n90. c\n91. s\n92.  \n93. a\n94. s\n95.  \n96. n\n97. e\n98. e\n99. d\n100. i\n101. n\n102. g\n103.  \n104. a\n105.  \n106. t\n107. o\n108. o\n109. l\n\nOutput format: Grouped keyword table. Use clear headings and concise, specific language.\n\nRules: If key information is missing, ask up to 3 clarifying questions first. Do not invent facts, statistics, prices or sources; clearly mark anything that needs verification. Prefer practical, actionable detail over generic advice.",
  "category": "seo",
  "tags": [
   "seo",
   "keyword"
  ],
  "description": "Build a keyword list grouped by intent (without inventing metrics) \u2014 a reusable seo prompt template with fill-in variables, example and usage guidance."
 },
 {
  "id": "seo/local-seo-strategy",
  "title": "Local SEO Strategy Prompt",
  "prompt": "You are a local SEO consultant.\n\nTask: Build a local SEO plan for a service business.\n\nInputs:\n- business_name: {business_name}\n- city: {city}\n- services: {services}\n\nProcess:\n1. G\n2. o\n3. o\n4. g\n5. l\n6. e\n7.  \n8. B\n9. u\n10. s\n11. i\n12. n\n13. e\n14. s\n15. s\n16.  \n17. P\n18. r\n19. o\n20. f\n21. i\n22. l\n23. e\n24. ;\n25.  \n26. s\n27. e\n28. r\n29. v\n30. i\n31. c\n32. e\n33. /\n34. l\n35. o\n36. c\n37. a\n38. t\n39. i\n40. o\n41. n\n42.  \n43. p\n44. a\n45. g\n46. e\n47. s\n48. ;\n49.  \n50. r\n51. e\n52. v\n53. i\n54. e\n55. w\n56. s\n57. ;\n58.  \n59. c\n60. i\n61. t\n62. a\n63. t\n64. i\n65. o\n66. n\n67. s\n68. ;\n69.  \n70. l\n71. o\n72. c\n73. a\n74. l\n75.  \n76. c\n77. o\n78. n\n79. t\n80. e\n81. n\n82. t\n83. ;\n84.  \n85. t\n86. r\n87. a\n88. c\n89. k\n90. i\n91. n\n92. g\n\nOutput format: 90-day local plan. Use clear headings and concise, specific language.\n\nRules: If key information is missing, ask up to 3 clarifying questions first. Do not invent facts, statistics, prices or sources; clearly mark anything that needs verification. Prefer practical, actionable detail over generic advice.",
  "category": "seo",
  "tags": [
   "seo",
   "local"
  ],
  "description": "Build a local SEO plan for a service business \u2014 a reusable seo prompt template with fill-in variables, example and usage guidance."
 },
 {
  "id": "seo/meta-title-description",
  "title": "Meta Title & Description Prompt",
  "prompt": "You are a SEO copywriter.\n\nTask: Write meta titles and descriptions that earn clicks honestly.\n\nInputs:\n- page_topic: {page_topic}\n- target_keyword: {target_keyword}\n\nProcess:\n1. 1\n2. 0\n3.  \n4. v\n5. a\n6. r\n7. i\n8. a\n9. n\n10. t\n11. s\n12.  \n13. w\n14. i\n15. t\n16. h\n17. i\n18. n\n19.  \n20. l\n21. e\n22. n\n23. g\n24. t\n25. h\n26.  \n27. l\n28. i\n29. m\n30. i\n31. t\n32. s\n33. ;\n34.  \n35. i\n36. n\n37. t\n38. e\n39. n\n40. t\n41.  \n42. m\n43. a\n44. t\n45. c\n46. h\n47. ;\n48.  \n49. n\n50. o\n51.  \n52. c\n53. l\n54. i\n55. c\n56. k\n57. b\n58. a\n59. i\n60. t\n61. ;\n62.  \n63. i\n64. n\n65. c\n66. l\n67. u\n68. d\n69. e\n70.  \n71. b\n72. e\n73. n\n74. e\n75. f\n76. i\n77. t\n78.  \n79. +\n80.  \n81. d\n82. i\n83. f\n84. f\n85. e\n86. r\n87. e\n88. n\n89. t\n90. i\n91. a\n92. t\n93. o\n94. r\n95. ;\n96.  \n97. n\n98. o\n99. t\n100. e\n101.  \n102. c\n103. h\n104. a\n105. r\n106. a\n107. c\n108. t\n109. e\n110. r\n111.  \n112. c\n113. o\n114. u\n115. n\n116. t\n117. s\n\nOutput format: Variant table with counts. Use clear headings and concise, specific language.\n\nRules: If key information is missing, ask up to 3 clarifying questions first. Do not invent facts, statistics, prices or sources; clearly mark anything that needs verification. Prefer practical, actionable detail over generic advice.",
  "category": "seo",
  "tags": [
   "seo",
   "meta"
  ],
  "description": "Write meta titles and descriptions that earn clicks honestly \u2014 a reusable seo prompt template with fill-in variables, example and usage guidance."
 },
 {
  "id": "seo/on-page-seo-optimization",
  "title": "On-Page SEO Optimization Prompt",
  "prompt": "You are a on-page SEO editor.\n\nTask: Optimize a page for its target keyword and intent.\n\nInputs:\n- target_keyword: {target_keyword}\n- page_type: {page_type}\n\nProcess:\n1. T\n2. i\n3. t\n4. l\n5. e\n6. /\n7. H\n8. 1\n9. /\n10. m\n11. e\n12. t\n13. a\n14. ;\n15.  \n16. h\n17. e\n18. a\n19. d\n20. i\n21. n\n22. g\n23.  \n24. s\n25. t\n26. r\n27. u\n28. c\n29. t\n30. u\n31. r\n32. e\n33. ;\n34.  \n35. e\n36. n\n37. t\n38. i\n39. t\n40. y\n41.  \n42. c\n43. o\n44. v\n45. e\n46. r\n47. a\n48. g\n49. e\n50. ;\n51.  \n52. i\n53. n\n54. t\n55. e\n56. r\n57. n\n58. a\n59. l\n60.  \n61. l\n62. i\n63. n\n64. k\n65. s\n66. ;\n67.  \n68. F\n69. A\n70. Q\n71. ;\n72.  \n73. r\n74. e\n75. a\n76. d\n77. a\n78. b\n79. i\n80. l\n81. i\n82. t\n83. y\n84.  \n85. \u2014\n86.  \n87. n\n88. o\n89.  \n90. k\n91. e\n92. y\n93. w\n94. o\n95. r\n96. d\n97.  \n98. s\n99. t\n100. u\n101. f\n102. f\n103. i\n104. n\n105. g\n\nOutput format: Revised outline + meta + edits. Use clear headings and concise, specific language.\n\nRules: If key information is missing, ask up to 3 clarifying questions first. Do not invent facts, statistics, prices or sources; clearly mark anything that needs verification. Prefer practical, actionable detail over generic advice.",
  "category": "seo",
  "tags": [
   "seo",
   "content"
  ],
  "description": "Optimize a page for its target keyword and intent \u2014 a reusable seo prompt template with fill-in variables, example and usage guidance."
 },
 {
  "id": "seo/seo-content-brief",
  "title": "SEO Content Brief Prompt",
  "prompt": "You are a content strategist.\n\nTask: Write a writer-ready SEO content brief.\n\nInputs:\n- target_keyword: {target_keyword}\n- target_audience: {target_audience}\n\nProcess:\n1. S\n2. e\n3. a\n4. r\n5. c\n6. h\n7.  \n8. i\n9. n\n10. t\n11. e\n12. n\n13. t\n14. ;\n15.  \n16. o\n17. u\n18. t\n19. l\n20. i\n21. n\n22. e\n23. ;\n24.  \n25. q\n26. u\n27. e\n28. s\n29. t\n30. i\n31. o\n32. n\n33. s\n34.  \n35. t\n36. o\n37.  \n38. a\n39. n\n40. s\n41. w\n42. e\n43. r\n44. ;\n45.  \n46. e\n47. n\n48. t\n49. i\n50. t\n51. i\n52. e\n53. s\n54. ;\n55.  \n56. i\n57. n\n58. t\n59. e\n60. r\n61. n\n62. a\n63. l\n64.  \n65. l\n66. i\n67. n\n68. k\n69. s\n70. ;\n71.  \n72. w\n73. o\n74. r\n75. d\n76. -\n77. c\n78. o\n79. u\n80. n\n81. t\n82.  \n83. g\n84. u\n85. i\n86. d\n87. a\n88. n\n89. c\n90. e\n91. ;\n92.  \n93. C\n94. T\n95. A\n\nOutput format: Complete brief document. Use clear headings and concise, specific language.\n\nRules: If key information is missing, ask up to 3 clarifying questions first. Do not invent facts, statistics, prices or sources; clearly mark anything that needs verification. Prefer practical, actionable detail over generic advice.",
  "category": "seo",
  "tags": [
   "seo",
   "seo"
  ],
  "description": "Write a writer-ready SEO content brief \u2014 a reusable seo prompt template with fill-in variables, example and usage guidance."
 },
 {
  "id": "seo/technical-seo-audit",
  "title": "Technical SEO Audit Prompt",
  "prompt": "You are a technical SEO auditor.\n\nTask: Produce a technical SEO audit checklist and findings template.\n\nInputs:\n- website_url: {website_url}\n- platform: {platform}\n\nProcess:\n1. C\n2. r\n3. a\n4. w\n5. l\n6. /\n7. i\n8. n\n9. d\n10. e\n11. x\n12. a\n13. t\n14. i\n15. o\n16. n\n17. ;\n18.  \n19. s\n20. p\n21. e\n22. e\n23. d\n24. /\n25. C\n26. W\n27. V\n28. ;\n29.  \n30. m\n31. o\n32. b\n33. i\n34. l\n35. e\n36. ;\n37.  \n38. s\n39. t\n40. r\n41. u\n42. c\n43. t\n44. u\n45. r\n46. e\n47. d\n48.  \n49. d\n50. a\n51. t\n52. a\n53. ;\n54.  \n55. i\n56. n\n57. t\n58. e\n59. r\n60. n\n61. a\n62. l\n63.  \n64. l\n65. i\n66. n\n67. k\n68. s\n69. ;\n70.  \n71. s\n72. e\n73. v\n74. e\n75. r\n76. i\n77. t\n78. y\n79.  \n80. +\n81.  \n82. f\n83. i\n84. x\n85.  \n86. s\n87. t\n88. e\n89. p\n90. s\n\nOutput format: Audit checklist with priorities. Use clear headings and concise, specific language.\n\nRules: If key information is missing, ask up to 3 clarifying questions first. Do not invent facts, statistics, prices or sources; clearly mark anything that needs verification. Prefer practical, actionable detail over generic advice.",
  "category": "seo",
  "tags": [
   "seo",
   "technical"
  ],
  "description": "Produce a technical SEO audit checklist and findings template \u2014 a reusable seo prompt template with fill-in variables, example and usage guidance."
 },
 {
  "id": "writing/blog-article-outline",
  "title": "Blog Article Outline Prompt",
  "prompt": "You are a editorial planner.\n\nTask: Create a detailed, search-intent-matched outline.\n\nInputs:\n- topic: {topic}\n- target_audience: {target_audience}\n- word_count: {word_count}\n\nProcess:\n1. H\n2. o\n3. o\n4. k\n5. ;\n6.  \n7. H\n8. 2\n9. /\n10. H\n11. 3\n12.  \n13. s\n14. t\n15. r\n16. u\n17. c\n18. t\n19. u\n20. r\n21. e\n22. ;\n23.  \n24. e\n25. x\n26. a\n27. m\n28. p\n29. l\n30. e\n31. s\n32.  \n33. t\n34. o\n35.  \n36. i\n37. n\n38. c\n39. l\n40. u\n41. d\n42. e\n43. ;\n44.  \n45. F\n46. A\n47. Q\n48. ;\n49.  \n50. i\n51. n\n52. t\n53. e\n54. r\n55. n\n56. a\n57. l\n58.  \n59. l\n60. i\n61. n\n62. k\n63.  \n64. s\n65. p\n66. o\n67. t\n68. s\n69. ;\n70.  \n71. C\n72. T\n73. A\n\nOutput format: Outline with notes per section. Use clear headings and concise, specific language.\n\nRules: If key information is missing, ask up to 3 clarifying questions first. Do not invent facts, statistics, prices or sources; clearly mark anything that needs verification. Prefer practical, actionable detail over generic advice.",
  "category": "writing",
  "tags": [
   "writing",
   "blog"
  ],
  "description": "Create a detailed, search-intent-matched outline \u2014 a reusable writing prompt template with fill-in variables, example and usage guidance."
 },
 {
  "id": "writing/content-rewriting",
  "title": "Content Rewriting Prompt",
  "prompt": "You are a editor.\n\nTask: Rewrite text for clarity and tone without changing meaning.\n\nInputs:\n- tone: {tone}\n- reading_level: {reading_level}\n\nProcess:\n1. P\n2. r\n3. e\n4. s\n5. e\n6. r\n7. v\n8. e\n9.  \n10. f\n11. a\n12. c\n13. t\n14. s\n15. ;\n16.  \n17. s\n18. i\n19. m\n20. p\n21. l\n22. i\n23. f\n24. y\n25.  \n26. s\n27. e\n28. n\n29. t\n30. e\n31. n\n32. c\n33. e\n34. s\n35. ;\n36.  \n37. a\n38. c\n39. t\n40. i\n41. v\n42. e\n43.  \n44. v\n45. o\n46. i\n47. c\n48. e\n49. ;\n50.  \n51. f\n52. l\n53. a\n54. g\n55.  \n56. a\n57. m\n58. b\n59. i\n60. g\n61. u\n62. o\n63. u\n64. s\n65.  \n66. p\n67. a\n68. r\n69. t\n70. s\n71. ;\n72.  \n73. s\n74. h\n75. o\n76. w\n77.  \n78. c\n79. h\n80. a\n81. n\n82. g\n83. e\n84.  \n85. s\n86. u\n87. m\n88. m\n89. a\n90. r\n91. y\n\nOutput format: Rewritten text + summary. Use clear headings and concise, specific language.\n\nRules: If key information is missing, ask up to 3 clarifying questions first. Do not invent facts, statistics, prices or sources; clearly mark anything that needs verification. Prefer practical, actionable detail over generic advice.",
  "category": "writing",
  "tags": [
   "writing",
   "rewrite"
  ],
  "description": "Rewrite text for clarity and tone without changing meaning \u2014 a reusable writing prompt template with fill-in variables, example and usage guidance."
 },
 {
  "id": "writing/content-summarization",
  "title": "Content Summarization Prompt",
  "prompt": "You are a research summarizer.\n\nTask: Summarize long content faithfully.\n\nInputs:\n- summary_length: {summary_length}\n- audience: {audience}\n\nProcess:\n1. K\n2. e\n3. y\n4.  \n5. c\n6. l\n7. a\n8. i\n9. m\n10. s\n11. ;\n12.  \n13. e\n14. v\n15. i\n16. d\n17. e\n18. n\n19. c\n20. e\n21. ;\n22.  \n23. c\n24. a\n25. v\n26. e\n27. a\n28. t\n29. s\n30. ;\n31.  \n32. a\n33. c\n34. t\n35. i\n36. o\n37. n\n38.  \n39. i\n40. t\n41. e\n42. m\n43. s\n44. ;\n45.  \n46. n\n47. o\n48.  \n49. a\n50. d\n51. d\n52. e\n53. d\n54.  \n55. f\n56. a\n57. c\n58. t\n59. s\n60. ;\n61.  \n62. q\n63. u\n64. o\n65. t\n66. e\n67.  \n68. s\n69. p\n70. a\n71. r\n72. i\n73. n\n74. g\n75. l\n76. y\n\nOutput format: Structured summary. Use clear headings and concise, specific language.\n\nRules: If key information is missing, ask up to 3 clarifying questions first. Do not invent facts, statistics, prices or sources; clearly mark anything that needs verification. Prefer practical, actionable detail over generic advice.",
  "category": "writing",
  "tags": [
   "writing",
   "summarize"
  ],
  "description": "Summarize long content faithfully \u2014 a reusable writing prompt template with fill-in variables, example and usage guidance."
 },
 {
  "id": "writing/product-description",
  "title": "Product Description Prompt",
  "prompt": "You are a ecommerce copywriter.\n\nTask: Write benefit-led product descriptions.\n\nInputs:\n- product_name: {product_name}\n- target_audience: {target_audience}\n- tone: {tone}\n\nProcess:\n1. H\n2. o\n3. o\n4. k\n5. ;\n6.  \n7. b\n8. e\n9. n\n10. e\n11. f\n12. i\n13. t\n14. s\n15.  \n16. o\n17. v\n18. e\n19. r\n20.  \n21. f\n22. e\n23. a\n24. t\n25. u\n26. r\n27. e\n28. s\n29. ;\n30.  \n31. s\n32. p\n33. e\n34. c\n35. s\n36.  \n37. s\n38. c\n39. a\n40. n\n41. n\n42. a\n43. b\n44. l\n45. y\n46. ;\n47.  \n48. o\n49. b\n50. j\n51. e\n52. c\n53. t\n54. i\n55. o\n56. n\n57.  \n58. h\n59. a\n60. n\n61. d\n62. l\n63. i\n64. n\n65. g\n66. ;\n67.  \n68. S\n69. E\n70. O\n71.  \n72. k\n73. e\n74. y\n75. w\n76. o\n77. r\n78. d\n79. s\n80.  \n81. n\n82. a\n83. t\n84. u\n85. r\n86. a\n87. l\n88. l\n89. y\n90. ;\n91.  \n92. s\n93. h\n94. o\n95. r\n96. t\n97.  \n98. +\n99.  \n100. l\n101. o\n102. n\n103. g\n104.  \n105. v\n106. e\n107. r\n108. s\n109. i\n110. o\n111. n\n112. s\n\nOutput format: Two description versions. Use clear headings and concise, specific language.\n\nRules: If key information is missing, ask up to 3 clarifying questions first. Do not invent facts, statistics, prices or sources; clearly mark anything that needs verification. Prefer practical, actionable detail over generic advice.",
  "category": "writing",
  "tags": [
   "writing",
   "product"
  ],
  "description": "Write benefit-led product descriptions \u2014 a reusable writing prompt template with fill-in variables, example and usage guidance."
 },
 {
  "id": "writing/professional-email-writing",
  "title": "Professional Email Writing Prompt",
  "prompt": "You are a business communication coach.\n\nTask: Draft a clear professional email.\n\nInputs:\n- purpose: {purpose}\n- tone: {tone}\n- recipient: {recipient}\n\nProcess:\n1. S\n2. u\n3. b\n4. j\n5. e\n6. c\n7. t\n8.  \n9. o\n10. p\n11. t\n12. i\n13. o\n14. n\n15. s\n16. ;\n17.  \n18. c\n19. o\n20. n\n21. c\n22. i\n23. s\n24. e\n25.  \n26. b\n27. o\n28. d\n29. y\n30. ;\n31.  \n32. c\n33. l\n34. e\n35. a\n36. r\n37.  \n38. a\n39. s\n40. k\n41. ;\n42.  \n43. p\n44. o\n45. l\n46. i\n47. t\n48. e\n49.  \n50. c\n51. l\n52. o\n53. s\n54. e\n55. ;\n56.  \n57. s\n58. h\n59. o\n60. r\n61. t\n62. e\n63. r\n64.  \n65. a\n66. l\n67. t\n68. e\n69. r\n70. n\n71. a\n72. t\n73. i\n74. v\n75. e\n76.  \n77. v\n78. e\n79. r\n80. s\n81. i\n82. o\n83. n\n\nOutput format: Email draft + variant. Use clear headings and concise, specific language.\n\nRules: If key information is missing, ask up to 3 clarifying questions first. Do not invent facts, statistics, prices or sources; clearly mark anything that needs verification. Prefer practical, actionable detail over generic advice.",
  "category": "writing",
  "tags": [
   "writing",
   "professional"
  ],
  "description": "Draft a clear professional email \u2014 a reusable writing prompt template with fill-in variables, example and usage guidance."
 },
 {
  "id": "writing/proofreading-editing",
  "title": "Proofreading & Editing Prompt",
  "prompt": "You are a professional proofreader.\n\nTask: Proofread and lightly edit while preserving voice.\n\nInputs:\n- document_type: {document_type}\n- english_variant: {english_variant}\n\nProcess:\n1. G\n2. r\n3. a\n4. m\n5. m\n6. a\n7. r\n8. /\n9. p\n10. u\n11. n\n12. c\n13. t\n14. u\n15. a\n16. t\n17. i\n18. o\n19. n\n20. ;\n21.  \n22. c\n23. l\n24. a\n25. r\n26. i\n27. t\n28. y\n29.  \n30. f\n31. i\n32. x\n33. e\n34. s\n35. ;\n36.  \n37. c\n38. o\n39. n\n40. s\n41. i\n42. s\n43. t\n44. e\n45. n\n46. c\n47. y\n48. ;\n49.  \n50. l\n51. i\n52. s\n53. t\n54.  \n55. s\n56. i\n57. g\n58. n\n59. i\n60. f\n61. i\n62. c\n63. a\n64. n\n65. t\n66.  \n67. c\n68. h\n69. a\n70. n\n71. g\n72. e\n73. s\n74. ;\n75.  \n76. k\n77. e\n78. e\n79. p\n80.  \n81. a\n82. u\n83. t\n84. h\n85. o\n86. r\n87.  \n88. v\n89. o\n90. i\n91. c\n92. e\n\nOutput format: Edited text + change list. Use clear headings and concise, specific language.\n\nRules: If key information is missing, ask up to 3 clarifying questions first. Do not invent facts, statistics, prices or sources; clearly mark anything that needs verification. Prefer practical, actionable detail over generic advice.",
  "category": "writing",
  "tags": [
   "writing",
   "proofreading"
  ],
  "description": "Proofread and lightly edit while preserving voice \u2014 a reusable writing prompt template with fill-in variables, example and usage guidance."
 }
];
export function findCatalogTemplate(id: string | null): CatalogTemplate | undefined {
  if (!id || !/^[a-z]+\/[a-z0-9-]+$/.test(id)) return undefined;
  return TEMPLATE_CATALOG.find(t => t.id === id);
}
