# Molting - AI 專案管理工具

## 專案概述
大學專題改造為個人工作用的 AI 專案管理工具。核心功能是將大目標拆解成可執行的小步驟，並提供相關學習資源，協助雲端架構相關專案的執行。

## 技術架構

### Frontend
- React.js + React Router，跑在 port 3000
- UI: PrimeReact, react-select, react-markdown
- 所有 API 呼叫使用硬編碼 user_id `"user123"`（尚無認證系統）

### Backend
- Flask (Python)，跑在 port 5000
- Firebase Admin SDK (Firestore) 作為資料庫
- LLM: Google Gemini 2.5 Flash（已從 Mistral 遷移）
- LangGraph Agent 用於任務管理對話
- Google Custom Search 用於學習資源推薦

### 資料庫 (Firestore)
```
users/{user_id}/
  ├── goalBreakdown/{goal_id}/        # 目標文件
  │   ├── tasks/{task_id}             # 子集合：拆解的任務
  │   └── files/{file_id}            # 子集合：上傳的檔案
  ├── habit_building/{habit_id}/      # 習慣養成
  │   └── tasks/{task_id}
  ├── articleReminders/{reminder_id}  # 文章提醒
  └── (root doc) working_habits: map  # 工作習慣設定
```

## 模組結構
```
server/
  ├── llm_model/          # LLM 整合層（Gemini API, LangGraph Agent）
  ├── goal_breakdown/     # 目標拆解
  ├── habits_building/    # 習慣養成
  ├── chat_bot/           # 聊天機器人
  ├── ai_agent/           # AI Agent（LangGraph）
  ├── file_manage/        # 檔案管理
  ├── article_reminder/   # 文章提醒
  ├── working_habits/     # 工作習慣
  └── llm_server/         # Google Search 整合
```

## 開發指令
```bash
# Frontend
cd client && npm install && npm start

# Backend
cd server && pip install -r requirements.txt && python3 app.py
```

## 環境變數 (server/.env)
```
GEMINI_API_KEY=...
API_BASE_URL=http://localhost:5000/api
```

## 注意事項
- Python 3.14 與部分套件有相容性問題，建議用 3.12
- Firebase 憑證檔 (JSON) 不在 git 中，需從 Firebase Console 下載
- 檔案上傳存在本地 `uploads/` 目錄
- 所有 API 回應使用繁體中文
