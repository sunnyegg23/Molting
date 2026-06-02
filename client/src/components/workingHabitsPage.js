import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Navbar from '../components/Navbar';
import { Toast } from 'primereact/toast';

function WorkingHabitsPage(){
    const { userId, currentUser, isNewUser, completeSetup } = useAuth();
    const navigate = useNavigate();
    const toast = useRef(null);
    const [workRole, setWorkRole] = useState('');
    const [dailyTime, setDailyTime] = useState('');
    const [taskPace, setTaskPace] = useState('');
    const [learningResource, setLearningResource] = useState('');
    const [focusAreas, setFocusAreas] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [selectedHabitId, setSelectedHabitId] = useState('');
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
      if (isNewUser) {
        setIsLoading(false);
        setIsEditing(true);
      } else {
        handleGetHabits();
      }
    }, []);

    const resetForm = () => {
      setWorkRole('');
      setDailyTime('');
      setTaskPace('');
      setLearningResource('');
      setFocusAreas('');
      setSelectedHabitId('');
      setIsEditing(false);
    };

    const handleGetHabits = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(`http://localhost:5000/api/habits?user_id=${userId}`);
        const habits = await response.json();

        if (habits.length > 0) {
          const habit = habits[0];
          setSelectedHabitId(habit.id);
          setWorkRole(habit.user_type || '');
          setDailyTime(habit.current_working_F || '');
          setTaskPace(habit.ideal_working_f || '');
          setLearningResource(habit.learning_type || '');
          setFocusAreas(habit.optional || '');
          setIsEditing(false);
        } else {
          resetForm();
          setIsEditing(true);
        }
      } catch (error) {
        console.error('錯誤', error);
        toast.current.show({
          severity: 'error',
          summary: '取得資料失敗',
          detail: error.message || '請稍後再試',
          life: 3000
        });
      } finally {
        setIsLoading(false);
      }
    };

    const handleUpdateHabits = async () => {
      if (!isEditing) {
        setIsEditing(true);
        return;
      }

      if (!workRole || !dailyTime || !taskPace || !learningResource) {
        toast.current.show({
          severity: 'warn',
          summary: '缺少資訊',
          detail: '請填寫所有必要欄位',
          life: 3000
        });
        return;
      }

      const data = {
        user_id: userId,
        habit_id: selectedHabitId,
        working_habit_data: {
          user_type: workRole,
          current_working_F: dailyTime,
          ideal_working_f: taskPace,
          learning_type: learningResource,
          optional: focusAreas,
          display_name: currentUser?.displayName || '',
          updated_at: new Date().toISOString()
        }
      };

      try {
        const response = await fetch('http://localhost:5000/api/habits', {
          method: selectedHabitId ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(selectedHabitId ? data : {
            user_id: userId,
            working_habit_data: data.working_habit_data
          }),
        });
        const result = await response.json();
        toast.current.show({
          severity: 'success',
          summary: selectedHabitId ? '更新成功' : '建立成功',
          detail: result.message,
          life: 3000
        });

        if (isNewUser) {
          completeSetup();
          setTimeout(() => navigate('/'), 1000);
          return;
        }

        handleGetHabits();
        setIsEditing(false);
      } catch (error) {
        toast.current.show({
          severity: 'error',
          summary: '錯誤',
          detail: error.message || error,
          life: 3000
        });
      }
    };

    const inputStyle = (editable) => ({
      width: "100%",
      padding: "12px 15px",
      borderRadius: "8px",
      border: "1px solid rgba(255, 255, 255, 0.2)",
      backgroundColor: editable ? "rgba(255, 255, 255, 0.95)" : "rgba(255, 255, 255, 0.1)",
      color: editable ? "#333" : "white",
      fontSize: "15px",
      transition: "all 0.3s ease",
      outline: "none",
      boxShadow: editable ? "0 2px 8px rgba(0, 0, 0, 0.1)" : "none",
    });

    const editable = isEditing || !selectedHabitId;

  return (
  <div className="CalendarPage">
    <Navbar />
    <Toast ref={toast} />

    <div style={{
      display: "flex", justifyContent: "center", alignItems: "center",
      minHeight: "calc(100vh - 60px)", width: "100%", padding: "20px 0",
      position: "relative", zIndex: 1,
    }}>
      <div style={{
        position: "absolute", top: "10%", left: "15%", width: "200px", height: "200px",
        borderRadius: "50%", background: "rgba(190, 104, 203, 0.1)", filter: "blur(60px)", zIndex: -1,
      }}></div>
      <div style={{
        position: "absolute", bottom: "15%", right: "10%", width: "250px", height: "250px",
        borderRadius: "50%", background: "rgba(110, 194, 185, 0.1)", filter: "blur(70px)", zIndex: -1,
      }}></div>

      <div style={{
        width: "90%", maxWidth: "900px", background: "rgba(40, 44, 52, 0.7)",
        backdropFilter: "blur(10px)", borderRadius: "16px",
        boxShadow: "0 10px 30px rgba(0, 0, 0, 0.25)", padding: "30px",
        color: "white", animation: "fadeIn 0.5s ease-out",
      }}>
        <h1 style={{
          fontSize: "28px", fontWeight: "600", textAlign: "center",
          marginBottom: "8px", color: "#fff",
        }}>
          {isNewUser ? '歡迎！請先設定您的工作偏好' : '個人工作偏好設定'}
        </h1>
        <p style={{
          textAlign: "center", color: "rgba(255,255,255,0.6)",
          fontSize: "14px", marginBottom: "30px",
        }}>
          這些資訊會幫助 AI 更精準地為您拆解專案任務
        </p>

        {/* 使用者資訊 */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          marginBottom: "25px", backgroundColor: "rgba(255, 255, 255, 0.1)",
          padding: "12px 20px", borderRadius: "10px",
        }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <span style={{ marginRight: "10px", fontSize: "18px" }}>👤</span>
            <div>
              <div style={{ fontSize: "13px", opacity: "0.8", marginBottom: "3px" }}>
                {currentUser?.displayName || '使用者'}
              </div>
              <div style={{ fontWeight: "500", fontSize: "13px", opacity: "0.6" }}>
                {currentUser?.email || ''}
              </div>
            </div>
          </div>
          {isEditing && (
            <div style={{
              backgroundColor: "rgba(100, 180, 100, 0.2)",
              padding: "6px 12px", borderRadius: "20px", fontSize: "13px",
            }}>
              ✏️ 編輯模式
            </div>
          )}
        </div>

        {/* 表單 */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "30px",
        }}>
          {/* 左欄 */}
          <div>
            {/* 工作角色 */}
            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", marginBottom: "8px", fontSize: "15px", fontWeight: "500" }}>
                您的工作角色 <span style={{ color: "#ff7878" }}>*</span>
              </label>
              <input
                type="text"
                value={workRole}
                onChange={(e) => setWorkRole(e.target.value)}
                placeholder="例如：雲端助理架構師、後端工程師、PM"
                style={inputStyle(editable)}
                disabled={!editable}
              />
              <div style={{ fontSize: "12px", color: "rgba(255, 255, 255, 0.6)", marginTop: "5px" }}>
                💡 讓 AI 了解您的專業背景，提供更適合的任務建議
              </div>
            </div>

            {/* 每天可投入時間 */}
            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", marginBottom: "8px", fontSize: "15px", fontWeight: "500" }}>
                每天可投入學習/Side Project 的時間 <span style={{ color: "#ff7878" }}>*</span>
              </label>
              <select value={dailyTime} onChange={(e) => setDailyTime(e.target.value)}
                style={inputStyle(editable)} disabled={!editable}>
                <option value="">請選擇</option>
                <option value="30分鐘以內">30 分鐘以內</option>
                <option value="30分鐘-1小時">30 分鐘 ~ 1 小時</option>
                <option value="1-2小時">1 ~ 2 小時</option>
                <option value="2-3小時">2 ~ 3 小時</option>
                <option value="3小時以上">3 小時以上</option>
                <option value="週末集中">平日沒空，週末集中處理</option>
              </select>
              <div style={{ fontSize: "12px", color: "rgba(255, 255, 255, 0.6)", marginTop: "5px" }}>
                ⏰ AI 會根據您的可用時間來安排每日任務量
              </div>
            </div>

            {/* 任務節奏偏好 */}
            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", marginBottom: "8px", fontSize: "15px", fontWeight: "500" }}>
                偏好的任務節奏 <span style={{ color: "#ff7878" }}>*</span>
              </label>
              <select value={taskPace} onChange={(e) => setTaskPace(e.target.value)}
                style={inputStyle(editable)} disabled={!editable}>
                <option value="">請選擇</option>
                <option value="少量多餐">少量多餐 — 每天做一點，持續推進</option>
                <option value="集中衝刺">集中衝刺 — 一次專注做完一大塊</option>
                <option value="混合模式">混合模式 — 平日做小任務，週末衝刺大任務</option>
                <option value="彈性安排">彈性安排 — 依當天狀況決定</option>
              </select>
              <div style={{ fontSize: "12px", color: "rgba(255, 255, 255, 0.6)", marginTop: "5px" }}>
                🎯 影響任務的分配方式和每日任務數量
              </div>
            </div>

            {/* 學習資源偏好 */}
            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", marginBottom: "8px", fontSize: "15px", fontWeight: "500" }}>
                偏好的學習資源類型 <span style={{ color: "#ff7878" }}>*</span>
              </label>
              <select value={learningResource} onChange={(e) => setLearningResource(e.target.value)}
                style={inputStyle(editable)} disabled={!editable}>
                <option value="">請選擇</option>
                <option value="官方文件">官方文件 (AWS Docs, MDN 等)</option>
                <option value="影片教學">影片教學 (YouTube, Udemy 等)</option>
                <option value="實作Lab">實作 Lab / Workshop (手把手操作)</option>
                <option value="部落格文章">技術部落格 / 教學文章</option>
                <option value="混合學習">以上都好，混合學習</option>
              </select>
              <div style={{ fontSize: "12px", color: "rgba(255, 255, 255, 0.6)", marginTop: "5px" }}>
                📚 AI 推薦學習資源時會優先推薦您偏好的類型
              </div>
            </div>
          </div>

          {/* 右欄 */}
          <div>
            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", marginBottom: "8px", fontSize: "15px", fontWeight: "500" }}>
                目前想加強的領域 & 遇到的困難
              </label>
              <textarea
                value={focusAreas}
                onChange={(e) => setFocusAreas(e.target.value)}
                placeholder={"例如：\n• 想加強：AWS 網路架構 (VPC, Transit Gateway)、IaC (Terraform)\n• 困難：對 Control Tower 和 Landing Zone 不熟悉\n• 目前在做：幫客戶規劃雲端架構遷移\n• 已有證照/經驗：SAA, SAP, DEA 等"}
                style={{
                  ...inputStyle(editable),
                  height: "280px",
                  lineHeight: "1.6",
                  resize: "none",
                }}
                disabled={!editable}
              />
              <div style={{ fontSize: "12px", color: "rgba(255, 255, 255, 0.6)", marginTop: "5px" }}>
                📝 越具體越好！AI 會根據這些資訊調整任務難度和推薦內容
              </div>
            </div>
          </div>
        </div>

        {/* 說明卡片 */}
        <div style={{
          backgroundColor: "rgba(100, 100, 180, 0.15)",
          borderRadius: "10px", padding: "15px", marginTop: "20px",
        }}>
          <div style={{ display: "flex", alignItems: "center", marginBottom: "10px" }}>
            <span style={{ fontSize: "18px", marginRight: "10px" }}>ℹ️</span>
            <span style={{ fontWeight: "500", fontSize: "16px" }}>這些資訊怎麼被使用？</span>
          </div>
          <p style={{
            margin: "0", fontSize: "14px", lineHeight: "1.5",
            color: "rgba(255, 255, 255, 0.8)",
          }}>
            當您建立新的專案目標時，AI 會參考您的工作角色、可用時間和學習偏好，將大目標拆解成適合您節奏的小任務，
            並推薦對應的學習資源。您可以隨時回來修改這些設定。
          </p>
        </div>

        {/* 底部按鈕 */}
        <div style={{
          marginTop: "20px", paddingTop: "20px",
          borderTop: "1px solid rgba(255, 255, 255, 0.1)",
        }}>
          <div style={{ color: "rgba(255, 255, 255, 0.6)", fontSize: "13px", marginBottom: "20px" }}>
            <span style={{ color: "#ff7878" }}>*</span> 標記為必填欄位
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "15px" }}>
            {!isNewUser && (
              <button onClick={resetForm}
                style={{
                  backgroundColor: "rgba(144, 164, 174, 0.1)",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  padding: "0 20px", height: "44px", color: "white",
                  borderRadius: "8px", fontWeight: "500",
                  opacity: !isEditing ? 0.5 : 1,
                  cursor: !isEditing ? "not-allowed" : "pointer",
                }}
                disabled={!isEditing}
              >
                🔄 清空表單
              </button>
            )}

            <button onClick={handleUpdateHabits}
              style={{
                backgroundColor: isEditing ? "rgba(100, 180, 100, 0.3)" : "rgba(100, 100, 180, 0.3)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                padding: "0 20px", height: "44px", color: "white",
                borderRadius: "8px", fontWeight: "500",
                transition: "all 0.2s ease",
                boxShadow: "0 2px 10px rgba(0, 0, 0, 0.1)",
                cursor: "pointer",
              }}
            >
              {isNewUser ? "🚀 開始使用" : isEditing ? "💾 儲存變更" : "✏️ 編輯設定"}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
);
}

export default WorkingHabitsPage;
