<template>
  <div class="dashboard-wrapper">
    <header class="page-header">
      <div class="user-profile-summary">
        <a-avatar :size="64" class="student-avatar">{{
          authStore.studentId?.charAt(0)
        }}</a-avatar>
        <div class="identity">
          <h1>{{ greeting }}, {{ authStore.studentId || "Scholar" }}</h1>
          <div class="academic-badge">
            <span class="status-indicator"></span>
            Undergraduate • Software Engineering • Year III
          </div>
        </div>
      </div>
      <div class="header-actions">
        <a-button type="default" class="secondary-btn"
          >Academic Calendar</a-button
        >
        <a-dropdown :trigger="['click']">
          <a-button type="primary" class="primary-btn">
            <template #icon><DownloadOutlined /></template>
            Download Documents <DownOutlined />
          </a-button>
          <template #overlay>
            <a-menu>
              <a-menu-item key="transcript"
                ><FilePdfOutlined /> Official Transcript</a-menu-item
              >
              <a-menu-item key="idcard"
                ><IdcardOutlined /> Digital ID Card</a-menu-item
              >
              <a-menu-item key="cert"
                ><SolutionOutlined /> Enrollment Certificate</a-menu-item
              >
            </a-menu>
          </template>
        </a-dropdown>
      </div>
    </header>

    <a-row :gutter="[20, 20]" class="kpi-row">
      <a-col
        :xs="24"
        :sm="12"
        :xl="6"
        v-for="kpi in academicData.stats"
        :key="kpi.title"
      >
        <a-card :bordered="false" class="kpi-card">
          <div class="kpi-inner">
            <div
              class="kpi-icon"
              :style="{ backgroundColor: kpi.color + '15', color: kpi.color }"
            >
              <component :is="kpi.icon" />
            </div>
            <div class="kpi-data">
              <span class="label">{{ kpi.title }}</span>
              <div class="value-group">
                <span class="value">{{ kpi.value }}</span>
                <span v-if="kpi.suffix" class="suffix">{{ kpi.suffix }}</span>
              </div>
            </div>
            <div class="mini-chart">
              <svg viewBox="0 0 100 30" width="60">
                <path
                  d="M0 25 Q 25 5, 50 15 T 100 5"
                  fill="none"
                  :stroke="kpi.color"
                  stroke-width="2"
                />
              </svg>
            </div>
          </div>
        </a-card>
      </a-col>
    </a-row>

    <a-row :gutter="[24, 24]">
      <a-col :xs="24" :xl="16">
        <a-card
          class="glass-card main-table-card"
          title="Current Semester Enrollment"
        >
          <template #extra>
            <a-tag color="processing"
              >{{ academicData.semester }} Semester</a-tag
            >
          </template>

          <a-table
            :columns="tableColumns"
            :data-source="academicData.courses"
            :pagination="false"
            :loading="isLoading"
            :scroll="{ x: 800 }"
            class="enterprise-table"
          >
            <template #bodyCell="{ column, record }">
              <template v-if="column.key === 'status'">
                <a-badge
                  :status="
                    record.status === 'Active' ? 'processing' : 'default'
                  "
                  :text="record.status"
                />
              </template>
              <template v-if="column.key === 'grade'">
                <span class="grade-text">{{
                  record.midtermScore || "--"
                }}</span>
              </template>
            </template>
          </a-table>
        </a-card>
      </a-col>

      <a-col :xs="24" :xl="8">
        <div class="sidebar-stack">
          <a-card title="Academic Timeline" class="glass-card">
            <a-timeline mode="left">
              <a-timeline-item
                v-for="event in academicData.deadlines"
                :key="event.id"
                :color="event.color"
              >
                <template #dot v-if="event.urgent">
                  <ClockCircleOutlined style="font-size: 16px" />
                </template>
                <div class="timeline-content">
                  <span class="date">{{ event.date }}</span>
                  <p class="event-title">{{ event.title }}</p>
                </div>
              </a-timeline-item>
            </a-timeline>
          </a-card>

          <div class="resource-grid">
            <div class="resource-item">
              <VerifiedOutlined />
              <span>Online Clearance</span>
            </div>
            <div class="resource-item">
              <HomeOutlined />
              <span>Dorm Placement</span>
            </div>
            <div class="resource-item">
              <ScheduleOutlined />
              <span>Exam Slip</span>
            </div>
            <div class="resource-item highlight">
              <CustomerServiceOutlined />
              <span>Student Support</span>
            </div>
          </div>
        </div>
      </a-col>
    </a-row>
  </div>
</template>

<script setup lang="ts">
  import { ref, computed, onMounted } from "vue";
  import { useAuthStore } from "@/stores/auth";
  import {
    DownloadOutlined,
    BookOutlined,
    TrophyOutlined,
    ClockCircleOutlined,
    CheckCircleOutlined,
    DownOutlined,
    FilePdfOutlined,
    IdcardOutlined,
    SolutionOutlined,
    VerifiedOutlined,
    HomeOutlined,
    ScheduleOutlined,
    CustomerServiceOutlined,
    LineChartOutlined,
  } from "@ant-design/icons-vue";

  const authStore = useAuthStore();
  const isLoading = ref(false);

  const academicData = ref({
    semester: "Spring 2026",
    stats: [
      {
        title: "Cumulative GPA",
        value: "3.88",
        color: "#aa3bff",
        icon: TrophyOutlined,
      },
      {
        title: "Credits Earned",
        value: "112",
        suffix: "/ 140",
        color: "#1890ff",
        icon: BookOutlined,
      },
      {
        title: "Avg. Attendance",
        value: "96",
        suffix: "%",
        color: "#52c41a",
        icon: CheckCircleOutlined,
      },
      {
        title: "GPA Projection",
        value: "+0.14",
        suffix: "Trend",
        color: "#faad14",
        icon: LineChartOutlined,
      },
    ],
    courses: [
      {
        key: "1",
        name: "Advanced Software Architecture",
        code: "SWE-401",
        cr: 4,
        status: "Active",
        midtermScore: "A-",
      },
      {
        key: "2",
        name: "Distributed Systems & Cloud",
        code: "CS-302",
        cr: 3,
        status: "Active",
        midtermScore: "B+",
      },
      {
        key: "3",
        name: "Machine Learning Foundations",
        code: "AI-201",
        cr: 3,
        status: "Active",
        midtermScore: "A",
      },
    ],
    deadlines: [
      {
        id: 1,
        title: "Thesis Proposal Submission",
        date: "May 12, 2026",
        color: "red",
        urgent: true,
      },
      {
        id: 2,
        title: "Course Registration (Fall 26)",
        date: "June 02, 2026",
        color: "blue",
        urgent: false,
      },
      {
        id: 3,
        title: "Departmental Exit Exam",
        date: "June 15, 2026",
        color: "gray",
        urgent: false,
      },
    ],
  });

  // 2. LOGIC
  const greeting = computed(() => {
    const hr = new Date().getHours();
    if (hr < 12) return "Good Morning";
    if (hr < 17) return "Good Afternoon";
    return "Good Evening";
  });

  const tableColumns = [
    { title: "Course Detail", dataIndex: "name", key: "name", fixed: "left" },
    { title: "Code", dataIndex: "code", key: "code", width: 120 },
    { title: "Credits", dataIndex: "cr", key: "cr", align: "center" },
    { title: "Midterm", key: "grade", align: "center" },
    { title: "Status", key: "status" },
  ];

  // 3. API ATTACHMENT POINT
  onMounted(async () => {
    // isLoading.value = true;
    // const data = await api.getStudentDashboard();
    // academicData.value = data;
    // isLoading.value = false;
  });
</script>

<style scoped lang="less">
  .dashboard-wrapper {
    padding: 0 0 40px 0;
    max-width: 1600px;
    margin: 0 auto;
    overflow-x: hidden;
  }

  /* HEADER STYLE: Flex-wrap and fluid sizing prevents overlap */
  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 20px;
    margin-bottom: 40px;

    .user-profile-summary {
      display: flex;
      align-items: center;
      gap: 20px;
    }

    .student-avatar {
      background: var(--accent);
      box-shadow: var(--shadow);
      font-weight: bold;
      flex-shrink: 0;
    }

    h1 {
      margin: 0;
      font-size: clamp(1.4rem, 4vw, 1.8rem);
      font-weight: 700;
    }

    .academic-badge {
      font-size: 0.9rem;
      color: var(--text);
      display: flex;
      align-items: center;
      gap: 8px;

      .status-indicator {
        width: 8px;
        height: 8px;
        background: #52c41a;
        border-radius: 50%;
        box-shadow: 0 0 8px rgba(82, 196, 26, 0.5);
      }
    }

    .header-actions {
      display: flex;
      gap: 12px;
      @media (max-width: 600px) {
        width: 100%;
        .ant-btn {
          flex: 1;
        }
      }
    }
  }

  /* KPI CARDS */
  .kpi-card {
    border-radius: 12px;
    background: var(--bg-container);
    border: 1px solid var(--border);
    overflow: hidden;

    .kpi-inner {
      display: flex;
      align-items: center;
      gap: 16px;
      position: relative;
    }

    .kpi-icon {
      width: 48px;
      height: 48px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
    }

    .label {
      font-size: 0.85rem;
      color: var(--text);
      display: block;
    }
    .value {
      font-size: 1.4rem;
      font-weight: 700;
      color: var(--text-h);
    }
    .suffix {
      font-size: 0.8rem;
      margin-left: 4px;
      opacity: 0.6;
    }

    .mini-chart {
      position: absolute;
      right: -5px;
      bottom: -5px;
      opacity: 0.4;
    }
  }

  /* ENTERPRISE TABLE */
  .enterprise-table {
    :deep(.ant-table-cell-fix-left),
    :deep(.ant-table-cell-fix-right) {
      background: var(--bg-container) !important;
      z-index: 2;
    }

    :deep(.ant-table-thead > tr > th) {
      background: var(--bg-container);
      font-weight: 600;
      border-bottom: 2px solid var(--border);
    }

    .grade-text {
      font-family: var(--mono);
      font-weight: bold;
      color: var(--accent);
    }
  }

  /* SIDEBAR WIDGETS */
  .glass-card {
    border-radius: 16px;
    background: var(--bg-container);
    border: 1px solid var(--border);
    margin-bottom: 24px;
  }

  .timeline-content {
    .date {
      font-size: 0.75rem;
      color: var(--accent);
      font-weight: 600;
    }
    .event-title {
      margin: 0;
      font-weight: 500;
      font-size: 0.9rem;
      color: var(--text-h);
    }
  }

  .resource-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }

  .resource-item {
    padding: 16px;
    background: var(--bg-container);
    border: 1px solid var(--border);
    border-radius: 12px;
    text-align: center;
    cursor: pointer;
    transition: all 0.3s;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;

    span {
      display: block;
      font-size: 0.75rem;
      font-weight: 600;
    }
    &:hover {
      border-color: var(--accent);
      color: var(--accent);
      background: var(--accent-hover-bg);
    }
    &.highlight {
      background: var(--accent);
      color: #fff;
      border-color: var(--accent);
      span {
        color: #fff;
      }
    }
  }

  /* RESPONSIVE FIXES */
  @media (max-width: 1024px) {
    .page-header {
      flex-direction: column;
      align-items: flex-start;
      gap: 20px;
    }
  }
</style>
