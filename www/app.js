/* ClassBridge - Application Engine & Reactive Logic */

// ==========================================
// 1. FIREBASE & AI LOGIC INITIALIZATION
// ==========================================

import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

// Supabase Project Credentials
const supabaseUrl = "https://nbqywcrfmgxhdlehbeir.supabase.co";
const supabaseKey = "sb_publishable__pnQrAmGdqNAsJpce29e7Q_mkiCQK3y";
let supabase = null;
let geminiModel = null;

try {
  supabase = createClient(supabaseUrl, supabaseKey);
  console.log("Supabase Client loaded successfully.");
} catch (e) {
  console.warn("Could not load Supabase, running in offline simulation mode:", e);
}

// ==========================================
// 2. MOCK DATABASE SYSTEM
// ==========================================

const mockDb = {
  users: [
    {
      id: "usr_1",
      email: "alex@stanford.edu",
      name: "Alex Morgan",
      university: "Stanford University",
      password: "password123",
      role: "student",
      skills: ["Python", "Algorithms", "UI Design"],
      groupsJoined: ["grp_1", "grp_3"],
      sessionsCompleted: 12,
      xp: 120
    },
    {
      id: "usr_2",
      email: "elena@stanford.edu",
      name: "Elena Rostova",
      university: "Stanford University",
      password: "password123",
      role: "tutor",
      skills: ["Data Structures", "C++", "Graphs"],
      groupsJoined: ["grp_1"],
      sessionsCompleted: 45,
      xp: 450
    },
    {
      id: "usr_3",
      email: "admin@university.edu",
      name: "Admin Moderator",
      university: "ClassBridge HQ",
      password: "admin",
      role: "admin",
      skills: ["Moderation", "System"],
      groupsJoined: [],
      sessionsCompleted: 0,
      xp: 999
    }
  ],

  groups: [
    {
      id: "grp_1",
      name: "Data Structures Study Hub",
      subject: "CS201",
      semester: "Sem 3",
      level: "Intermediate",
      college: "Stanford University",
      schedule: "Tuesdays & Thursdays, 4:00 PM",
      desc: "Deep dive into graphs, AVL trees, hash-maps and complex tree manipulation.",
      membersCount: 8,
      members: ["usr_1", "usr_2"]
    },
    {
      id: "grp_2",
      name: "Theory of Computation Elite",
      subject: "CS301",
      semester: "Sem 5",
      level: "Advanced",
      college: "MIT",
      schedule: "Mondays, 6:00 PM",
      desc: "Discussing Turing machines, pushdown automata, and NP-completeness proofs.",
      membersCount: 4,
      members: []
    },
    {
      id: "grp_3",
      name: "Practical Machine Learning",
      subject: "CS446",
      semester: "Sem 5",
      level: "Beginner",
      college: "Stanford University",
      schedule: "Wednesdays, 2:00 PM",
      desc: "Weekly code-alongs implementing neural networks, regressions, and clustering in PyTorch.",
      membersCount: 15,
      members: ["usr_1"]
    },
    {
      id: "grp_4",
      name: "Relational DBMS & SQL",
      subject: "CS245",
      semester: "Sem 3",
      level: "Intermediate",
      college: "Stanford University",
      schedule: "Fridays, 1:00 PM",
      desc: "Group study focusing on normalization, transaction isolation levels, and query optimization.",
      membersCount: 6,
      members: []
    },
    {
      id: "grp_5",
      name: "Aptitude & Interview Prep",
      subject: "APT101",
      semester: "Sem 7",
      level: "All Levels",
      college: "UC Berkeley",
      schedule: "Saturdays, 10:00 AM",
      desc: "Practicing logical reasoning, quantitative analysis, and behavioral mock interviews.",
      membersCount: 20,
      members: []
    }
  ],

  tutors: [
    {
      id: "tut_1",
      name: "Elena Rostova",
      university: "Stanford University",
      subjects: ["Data Structures", "C++", "Discrete Math"],
      rating: 4.9,
      reviews: 32,
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
      bio: "CS Teaching Assistant. Patient, graphics programmer, and loves simplifying recursive puzzles.",
      availability: ["10:00 AM", "04:30 PM"]
    },
    {
      id: "tut_2",
      name: "Marcus Chen",
      university: "Stanford University",
      subjects: ["Machine Learning", "Linear Algebra"],
      rating: 4.8,
      reviews: 24,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
      bio: "Masters student researching NLP. Happy to help with matrix algebra, neural nets or Python libraries.",
      availability: ["02:00 PM", "06:00 PM"]
    },
    {
      id: "tut_3",
      name: "Sophia Martinez",
      university: "Stanford University",
      subjects: ["Theory of Computation", "Algorithms"],
      rating: 5.0,
      reviews: 18,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
      bio: "Algorithm fanatic. Let's make NP-completeness and dynamic programming fun and intuitive!",
      availability: ["10:00 AM", "02:00 PM", "06:00 PM"]
    }
  ],

  chatHubs: [],

  bookedSessions: [],

  pendingTutors: [
    {
      id: "ptut_1",
      name: "David Kim",
      university: "Stanford University",
      subjects: ["Database Systems", "SQL"],
      credential: "A+ grade in CS245, SQL expert",
      email: "david@stanford.edu"
    }
  ],

  flaggedGroups: [
    {
      id: "grp_5",
      name: "Aptitude & Interview Prep",
      reason: "Spam advertisements posted in desc",
      reporter: "usr_1"
    }
  ],

  groupPosts: [
    {
      id: "post_1",
      groupId: "grp_1",
      userId: "usr_2",
      userName: "Elena Rostova",
      text: "Welcome to the Data Structures discussion! Feel free to ask questions about AVL Trees or Graphs.",
      createdAt: new Date().toISOString()
    }
  ],

  groupComments: [
    {
      id: "comment_1",
      postId: "post_1",
      userId: "usr_1",
      userName: "Alex Morgan",
      text: "Thanks Elena! I'm struggling with AVL tree rotations.",
      createdAt: new Date().toISOString()
    }
  ]
};

// ==========================================
// 3. STATE MANAGER
// ==========================================

let state = {
  _currentUser: null,
  activeScreen: "screen-welcome",
  activeTab: "tab-home",
  activeChatRoom: null,
  activeVideoCall: null,
  selectedBookingTutor: null,
  selectedBookingDay: null,
  selectedBookingTime: null,
  authRole: "student",
  loginRole: "student",
  theme: "light",
  countdownInterval: null
};

Object.defineProperty(state, 'currentUser', {
  get() {
    return this._currentUser;
  },
  set(val) {
    if (val) {
      if (!val.groupsJoined) val.groupsJoined = [];
      if (!val.skills) val.skills = [];
    }
    this._currentUser = val;
  }
});

// ==========================================
// 3.5 SUPABASE REAL-TIME DATABASE SYNCHRONIZATION
// ==========================================

let chatSubscription = null;

async function checkAuthSession() {
  if (!supabase) return;
  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (session && session.user) {
      const { data: profile, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', session.user.id)
        .single();
      if (!error && profile) {
        state.currentUser = profile;
        const adminBtn = document.getElementById("btn-admin-panel");
        if (adminBtn) adminBtn.style.display = profile.role === "admin" ? "block" : "none";
        
        subscribeToRealtimeAll();
        routeTo("screen-home");
      }
    }
  } catch (e) {
    console.warn("Error restoring Supabase session:", e);
  }
}

async function syncFromSupabase() {
  if (!supabase) return;
  try {
    // 1. Sync Tutors
    const { data: tutorsData, error: tutorsErr } = await supabase.from('tutors').select('*');
    if (!tutorsErr && tutorsData && tutorsData.length > 0) {
      mockDb.tutors = tutorsData;
    }

    // 2. Sync Study Groups
    const { data: groupsData, error: groupsErr } = await supabase.from('study_groups').select('*');
    if (!groupsErr && groupsData && groupsData.length > 0) {
      const { data: membersData } = await supabase.from('group_members').select('*');
      mockDb.groups = groupsData.map(g => {
        const groupMembers = membersData ? membersData.filter(m => m.group_id === g.id).map(m => m.user_id) : [];
        return {
          id: g.id,
          name: g.name,
          subject: g.subject,
          semester: g.semester,
          level: g.level,
          college: g.college,
          schedule: g.schedule,
          desc: g.description || "",
          membersCount: g.members_count || groupMembers.length,
          members: groupMembers
        };
      });
    }

    // 3. Sync User-specific data if logged in
    if (state.currentUser) {
      // Sync user profile details
      const { data: profileData } = await supabase.from('profiles').select('*').eq('id', state.currentUser.id).single();
      if (profileData) {
        state.currentUser = profileData;
      }

      // Sync user's joined groups
      const { data: joinedData } = await supabase.from('group_members').select('group_id').eq('user_id', state.currentUser.id);
      if (joinedData) {
        state.currentUser.groupsJoined = joinedData.map(r => r.group_id);
      }

      // Sync user's bookings (both as tutor or student)
      const { data: bookingsData } = await supabase.from('tutor_bookings').select('*');
      if (bookingsData) {
        mockDb.bookedSessions = bookingsData.map(b => ({
          id: b.id,
          tutorId: b.tutor_id,
          tutorName: b.tutor_name,
          userId: b.user_id,
          userName: b.user_name || "",
          subjects: b.subjects,
          day: b.day,
          time: b.time,
          mode: b.mode || "Online",
          meetingLink: b.meeting_link || "",
          venueName: b.venue_name || "",
          venueAddress: b.venue_address || ""
        }));
      }

      // Sync chat messages for this user's authorized rooms
      const isTutor = state.currentUser.role === 'tutor';
      const authorizedGroupRoomIds = isTutor ? [] : (state.currentUser.groupsJoined || []).map(gId => `chat_${gId}`);
      const authorizedSessionRoomIds = mockDb.bookedSessions
        .filter(s => s.userId === state.currentUser.id || s.tutorId === state.currentUser.id)
        .map(s => getSessionChatRoomId(s))
        .filter(Boolean);

      const authorizedRoomIds = [...authorizedGroupRoomIds, ...authorizedSessionRoomIds];

      let roomMessages = [];
      if (authorizedRoomIds.length > 0) {
        try {
          const { data, error } = await supabase
            .from('chat_messages')
            .select('*')
            .in('room_id', authorizedRoomIds);
          if (!error && data) {
            roomMessages = data;
          }
        } catch (chatErr) {
          console.warn("Failed to sync room messages from Supabase:", chatErr);
        }
      }

      // Sync DM messages for this user
      let dmMessages = [];
      try {
        const { data, error } = await supabase
          .from('chat_messages')
          .select('*')
          .or(`room_id.like.chat_dm_${state.currentUser.id}_%,room_id.like.chat_dm_%_${state.currentUser.id}`);
        if (!error && data) {
          dmMessages = data;
        }
      } catch (dmErr) {
        console.warn("Failed to sync DM messages from Supabase:", dmErr);
      }

      const chatData = [...roomMessages, ...dmMessages];

      if (chatData.length > 0) {
        chatData.forEach(m => {
          const roomId = m.room_id;
          let room = mockDb.chatHubs.find(c => c.id === roomId);
          if (!room && isAuthorizedChatRoom(roomId)) {
            const placeholder = createChatRoomPlaceholder(roomId);
            mockDb.chatHubs.push(placeholder);
            room = placeholder;
          }

          if (room) {
            room.messages = room.messages || [];
            if (!room.messages.some(existing => existing.id === m.id)) {
              room.messages.push({
                id: m.id,
                senderName: m.sender_name,
                text: m.text,
                time: new Date(m.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                createdAt: m.created_at,
                isBot: m.is_bot
              });
            }
          }
        });
      }

      // Fetch profiles for users we have DM or booked sessions with to resolve names and avatars
      const studentIds = [
        ...new Set([
          ...mockDb.bookedSessions.filter(s => s.tutorId === state.currentUser.id).map(s => s.userId),
          ...chatData.filter(m => m.room_id.startsWith('chat_dm_')).map(m => {
            const parts = m.room_id.replace('chat_dm_', '').split('_');
            return parts.find(id => id !== state.currentUser.id);
          })
        ])
      ].filter(Boolean);

      if (studentIds.length > 0) {
        try {
          const { data: profilesData } = await supabase
            .from('profiles')
            .select('*')
            .in('id', studentIds);
          if (profilesData) {
            profilesData.forEach(p => {
              let u = mockDb.users.find(usr => usr.id === p.id);
              if (!u) {
                u = { id: p.id };
                mockDb.users.push(u);
              }
              Object.assign(u, p);
            });
          }
        } catch (pErr) {
          console.warn("Failed to sync student profiles from Supabase:", pErr);
        }
      }
    }

    // Sync Group Posts
    try {
      const { data: postsData } = await supabase.from('group_posts').select('*');
      if (postsData && postsData.length > 0) {
        mockDb.groupPosts = postsData.map(p => ({
          id: p.id,
          groupId: p.group_id,
          userId: p.user_id,
          userName: p.user_name,
          text: p.text,
          createdAt: p.created_at
        }));
      }
    } catch (postsErr) {
      console.warn("Could not sync group_posts from Supabase:", postsErr);
    }

    // Sync Group Comments
    try {
      const { data: commentsData } = await supabase.from('group_comments').select('*');
      if (commentsData && commentsData.length > 0) {
        mockDb.groupComments = commentsData.map(c => ({
          id: c.id,
          postId: c.post_id,
          userId: c.user_id,
          userName: c.user_name,
          text: c.text,
          createdAt: c.created_at
        }));
      }
    } catch (commentsErr) {
      console.warn("Could not sync group_comments from Supabase:", commentsErr);
    }
  } catch (e) {
    console.warn("Failed to sync from Supabase database:", e);
  }
}

function getSessionChatRoomId(session) {
  return session && session.id ? `chat_session_${session.id}` : null;
}

function createChatRoomPlaceholder(roomId) {
  if (!state.currentUser) return {
    id: roomId,
    name: "Private Chat",
    isGroup: false,
    avatar: "",
    members: [],
    messages: []
  };

  // 1. Direct Messages (DM)
  if (roomId.startsWith('chat_dm_')) {
    const parts = roomId.replace('chat_dm_', '').split('_');
    const isTutor = state.currentUser.role === 'tutor';
    const otherId = parts.find(id => id !== state.currentUser.id);
    let name = "Direct Chat";
    let avatar = "";
    if (isTutor) {
      const student = mockDb.users.find(u => u.id === otherId);
      name = student ? student.name : "Student";
      avatar = student ? student.avatar_url || student.avatarUrl || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80" : "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80";
    } else {
      const tutor = mockDb.tutors.find(t => t.id === otherId);
      name = tutor ? tutor.name : "Tutor";
      avatar = tutor ? tutor.avatar || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80" : "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80";
    }
    return {
      id: roomId,
      name: name,
      isGroup: false,
      avatar: avatar,
      members: parts,
      messages: []
    };
  }

  // 2. Session Chats
  if (roomId.startsWith('chat_session_')) {
    const sessionId = roomId.replace('chat_session_', '');
    const session = mockDb.bookedSessions.find(s => String(s.id) === String(sessionId));
    const isTutor = state.currentUser.role === 'tutor';
    const otherName = isTutor ? session?.userName || "Student" : session?.tutorName || "Tutor";
    let avatar = "";
    if (isTutor) {
      const student = mockDb.users.find(u => u.id === session?.userId);
      avatar = student ? student.avatar_url || student.avatarUrl || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80" : "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80";
    } else {
      const tutor = mockDb.tutors.find(t => t.id === session?.tutorId);
      avatar = tutor ? tutor.avatar || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80" : "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80";
    }
    return {
      id: roomId,
      name: isTutor ? `Session with ${otherName}` : `Tutor ${otherName}`,
      isGroup: false,
      avatar: avatar,
      members: [session?.tutorId, session?.userId].filter(Boolean),
      messages: []
    };
  }

  // 3. Group Chats
  if (roomId.startsWith('chat_') && !roomId.startsWith('chat_session_') && !roomId.startsWith('chat_dm_')) {
    const groupId = roomId.replace('chat_', '');
    const group = mockDb.groups.find(g => g.id === groupId);
    return {
      id: roomId,
      name: group ? group.name : "Study Group Chat",
      isGroup: true,
      avatar: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=150&auto=format&fit=crop&q=80",
      members: [state.currentUser.id],
      messages: []
    };
  }

  return {
    id: roomId,
    name: "Private Chat",
    isGroup: false,
    avatar: "",
    members: [],
    messages: []
  };
}

function isAuthorizedChatRoom(roomId) {
  if (!state.currentUser) return false;

  // 1. Session Chats (Tutor Bookings)
  if (roomId.startsWith('chat_session_')) {
    const sessionId = roomId.replace('chat_session_', '');
    const session = mockDb.bookedSessions.find(s => String(s.id) === String(sessionId));
    return !!session && (session.userId === state.currentUser.id || session.tutorId === state.currentUser.id);
  }

  // 2. Direct Messages (DM)
  if (roomId.startsWith('chat_dm_')) {
    const parts = roomId.replace('chat_dm_', '').split('_');
    return parts.includes(state.currentUser.id);
  }

  // 3. Global Group Chats (Only students are authorized to access per requirements)
  if (roomId.startsWith('chat_')) {
    if (state.currentUser.role === 'tutor') return false;
    const groupId = roomId.replace('chat_', '');
    return (state.currentUser.groupsJoined || []).includes(groupId);
  }

  return false;
}

let bookingsSubscription = null;
let membersSubscription = null;

function subscribeToRealtimeAll() {
  if (!supabase) return;

  if (!chatSubscription) {
    chatSubscription = supabase
      .channel('public:chat_messages')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'chat_messages' }, payload => {
        const msg = payload.new;
        if (msg.sender_id === state.currentUser?.id) return; // ignore messages sent by self
        
        handleIncomingRealtimeMessage(msg);
      })
      .subscribe();
  }

  if (!bookingsSubscription) {
    bookingsSubscription = supabase
      .channel('public:tutor_bookings')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'tutor_bookings' }, () => {
        syncFromSupabase().then(() => {
          if (state.activeScreen === 'screen-chat') renderChatHub();
          if (state.activeScreen === 'screen-home') renderDashboard();
          if (state.activeScreen === 'screen-profile') renderProfilePage();
        });
      })
      .subscribe();
  }

  if (!membersSubscription) {
    membersSubscription = supabase
      .channel('public:group_members')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'group_members' }, () => {
        syncFromSupabase().then(() => {
          if (state.activeScreen === 'screen-chat') renderChatHub();
          if (state.activeScreen === 'screen-groups') renderGroupsPage();
          if (state.activeScreen === 'screen-profile') renderProfilePage();
        });
      })
      .subscribe();
  }
}

function handleIncomingRealtimeMessage(msg) {
  if (!isAuthorizedChatRoom(msg.room_id)) return;

  let room = mockDb.chatHubs.find(c => c.id === msg.room_id);
  if (!room) {
    room = createChatRoomPlaceholder(msg.room_id);
    mockDb.chatHubs.push(room);
  }

  room.messages = room.messages || [];
  const exists = room.messages.some(m => m.id === msg.id || (m.text === msg.text && m.senderName === msg.sender_name));
  if (!exists) {
    room.messages.push({
      id: msg.id,
      senderName: msg.sender_name,
      text: msg.text,
      time: new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      createdAt: msg.created_at,
      isBot: msg.is_bot
    });

    if (state.activeScreen === 'screen-chat-room' && state.activeChatRoom?.id === msg.room_id) {
      renderChatRoomMessages();
    } else {
      triggerNotification(`New message from ${msg.sender_name} in ${room.name}!`, "info");
      renderChatHub();
    }
  }
}

// ==========================================
// 4. INITIALIZATION & ROUTING ENGINE
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  // Bind dynamic globally scoped functions to window context to keep onclick events operational in ESM
  window.routeTo = routeTo;
  window.switchTab = switchTab;
  window.toggleAuthRole = toggleAuthRole;
  window.toggleLoginRole = toggleLoginRole;
  window.handleLogin = handleLogin;
  window.handleSignUp = handleSignUp;
  window.handleSocialLogin = handleSocialLogin;
  window.handleLogout = handleLogout;
  window.triggerForgotPassword = triggerForgotPassword;
  window.toggleTheme = toggleTheme;
  window.handleHomeSearch = handleHomeSearch;
  window.handlePillSearch = handlePillSearch;
  window.openCreateGroupModal = openCreateGroupModal;
  window.handleCreateGroup = handleCreateGroup;
  window.handleGroupSearch = handleGroupSearch;
  window.filterGroups = filterGroups;
  window.toggleGroupJoin = toggleGroupJoin;
  window.openGroupDetailDrawer = openGroupDetailDrawer;
  window.handleTutorSearch = handleTutorSearch;
  window.openBookingDrawer = openBookingDrawer;
  window.selectCalendarDay = selectCalendarDay;
  window.selectTimeSlot = selectTimeSlot;
  window.confirmTutorBooking = confirmTutorBooking;
  window.toggleTutorSessionModeFields = toggleTutorSessionModeFields;
  window.handleCreateTutorSession = handleCreateTutorSession;
  window.joinTutorSession = joinTutorSession;
  window.updateSessionDetails = updateSessionDetails;
  window.handleSaveTutorSessionLink = handleSaveTutorSessionLink;
  window.handleSaveTutorSessionVenue = handleSaveTutorSessionVenue;
  window.openChatRoom = openChatRoom;
  window.exitChatRoom = exitChatRoom;
  window.sendChatMessage = sendChatMessage;
  window.triggerFileUpload = triggerFileUpload;
  window.handleFileUpload = handleFileUpload;
  window.startVideoCall = startVideoCall;
  window.toggleVideoMic = toggleVideoMic;
  window.toggleVideoCam = toggleVideoCam;
  window.triggerMockScreenShare = triggerMockScreenShare;
  window.endVideoCall = endVideoCall;
  window.addProfileSkill = addProfileSkill;
  window.removeProfileSkill = removeProfileSkill;
  window.openDirectMessage = openDirectMessage;
  window.openViewStudentsModal = openViewStudentsModal;
  window.handleSaveTutorProfile = handleSaveTutorProfile;
  window.addTutorSkill = addTutorSkill;
  window.removeTutorSkill = removeTutorSkill;
  window.approveTutor = approveTutor;
  window.rejectTutor = rejectTutor;
  window.keepSpamGroup = keepSpamGroup;
  window.deleteSpamGroup = deleteSpamGroup;
  window.suspendUser = suspendUser;
  window.closeAllDrawers = closeAllDrawers;
  window.triggerProfilePhotoUpload = triggerProfilePhotoUpload;
  window.handleProfilePhotoUpload = handleProfilePhotoUpload;
  window.handleWelcomeCarouselClick = handleWelcomeCarouselClick;
  window.completeAuthNavigation = completeAuthNavigation;
  window.openHashtagGroup = openHashtagGroup;
  window.handleAddGroupPost = handleAddGroupPost;
  window.handleAddGroupComment = handleAddGroupComment;
  window.handleDeleteGroupPost = handleDeleteGroupPost;
  window.handleDeleteGroupComment = handleDeleteGroupComment;
  window.renderGroupDiscussions = renderGroupDiscussions;


  // Start chassis clock timer
  updateStatusClock();
  setInterval(updateStatusClock, 1000);

  // Initialize Supabase integrations
  checkAuthSession().then(() => {
    syncFromSupabase().then(() => {
      if (state.currentUser) {
        renderDashboard();
      }
    });
  });
});

function updateStatusClock() {
  const clock = document.getElementById("status-clock");
  if (clock) {
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    minutes = minutes < 10 ? "0" + minutes : minutes;
    clock.textContent = `${hours}:${minutes}`;
  }
}

// Router Screen Transition Handler
function routeTo(screenId, isBack = false) {
  const current = document.getElementById(state.activeScreen);
  const next = document.getElementById(screenId);
  
  if (!next) return;

  if (current) {
    current.classList.remove("active");
    if (isBack) {
      current.classList.remove("slide-left");
    } else {
      current.classList.add("slide-left");
    }
  }

  next.classList.remove("slide-left");
  next.classList.add("active");
  
  state.activeScreen = screenId;

  // Manage visibility of floating bottom navigation bar
  const navBar = document.getElementById("app-nav-bar");
  const authScreens = ["screen-welcome", "screen-login", "screen-signup", "screen-chat-room"];
  if (authScreens.includes(screenId) || !state.currentUser) {
    navBar.style.display = "none";
  } else {
    navBar.style.display = "flex";
  }

  // Toggle auth-mode body class and explicitly close all drawers prior to authentication
  const authLandingScreens = ["screen-welcome", "screen-login", "screen-signup"];
  if (authLandingScreens.includes(screenId) || !state.currentUser) {
    document.body.classList.add("auth-mode");
    closeAllDrawers();
  } else {
    document.body.classList.remove("auth-mode");
  }

  // Trigger screen-specific rendering loaders
  if (screenId === "screen-home") renderDashboard();
  if (screenId === "screen-groups") renderGroupsPage();
  if (screenId === "screen-tutors") renderTutorsPage();
  if (screenId === "screen-chat") renderChatHub();
  if (screenId === "screen-profile") renderProfilePage();
  if (screenId === "screen-admin") renderAdminPanel();
}

// Switch tabs inside Bottom Pill Navbar
function switchTab(tabId) {
  document.querySelectorAll(".nav-tab-item").forEach(el => el.classList.remove("active"));
  
  const activeTabEl = document.getElementById(tabId);
  if (activeTabEl) activeTabEl.classList.add("active");

  state.activeTab = tabId;

  if (tabId === "tab-home") routeTo("screen-home");
  if (tabId === "tab-groups") routeTo("screen-groups");
  if (tabId === "tab-tutors") routeTo("screen-tutors");
  if (tabId === "tab-chat") routeTo("screen-chat");
  if (tabId === "tab-profile") routeTo("screen-profile");
}

function handleWelcomeCarouselClick(tabKey) {
  if (state.currentUser) {
    switchTab(`tab-${tabKey}`);
  } else {
    state.postAuthRedirectTab = `tab-${tabKey}`;
    triggerNotification("Please sign in or sign up to access this section!", "info");
    routeTo("screen-login");
  }
}

function completeAuthNavigation() {
  if (state.postAuthRedirectTab) {
    const target = state.postAuthRedirectTab;
    state.postAuthRedirectTab = null;
    switchTab(target);
  } else {
    switchTab("tab-home");
  }
}

// ==========================================
// 5. AUTHENTICATION CONTROLS
// ==========================================

function toggleAuthRole(role) {
  state.authRole = role;
  document.getElementById("role-student").classList.toggle("active", role === "student");
  document.getElementById("role-tutor").classList.toggle("active", role === "tutor");
}

function toggleLoginRole(role, event) {
  if (event) event.preventDefault();
  state.loginRole = role;
  document.getElementById("login-role-student").classList.toggle("active", role === "student");
  document.getElementById("login-role-tutor").classList.toggle("active", role === "tutor");
}

async function handleLogin(event) {
  event.preventDefault();
  const email = document.getElementById("login-email").value.trim().toLowerCase();
  const pass = document.getElementById("login-password").value;

  if (supabase) {
    try {
      // 1. Login with Supabase Auth
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: pass
      });

      if (error) throw error;

      const user = data.user;

      // 2. Fetch Profile details
      let { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (profileError) throw profileError;

      // Ensure user defaults to Student if role does not exist
      if (!profile.role) {
        profile.role = state.loginRole || "student";
        try {
          await supabase.from('profiles').update({ role: profile.role }).eq('id', user.id);
        } catch (uErr) {
          console.warn("Failed to set default role in Supabase profiles:", uErr);
        }
      }

      state.currentUser = profile;
      
      // 3. Sync additional user details (joined groups, bookings)
      await syncFromSupabase();

      triggerNotification(`Logged in successfully! Welcome, ${profile.name}`, "success");
      
      const adminBtn = document.getElementById("btn-admin-panel");
      if (adminBtn) adminBtn.style.display = profile.role === "admin" ? "block" : "none";

      subscribeToRealtimeAll();
      completeAuthNavigation();
      return;
    } catch (e) {
      console.warn("Supabase Login failed, falling back to local user checking:", e);
    }
  }

  // Local Offline Fallback
  const foundUser = mockDb.users.find(u => u.email === email && u.password === pass);

  if (foundUser) {
    if (!foundUser.role) {
      foundUser.role = state.loginRole || "student";
    }
    state.currentUser = foundUser;
    triggerNotification(`Logged in successfully (Offline)! Welcome, ${foundUser.name}`, "success");
    
    const adminBtn = document.getElementById("btn-admin-panel");
    if (adminBtn) adminBtn.style.display = foundUser.role === "admin" ? "block" : "none";

    completeAuthNavigation();
  } else {
    triggerNotification("Invalid email or password combination.", "error");
  }
}

async function handleSignUp(event) {
  event.preventDefault();
  const name = document.getElementById("signup-name").value.trim();
  const uni = document.getElementById("signup-university").value.trim();
  const email = document.getElementById("signup-email").value.trim().toLowerCase();
  const pass = document.getElementById("signup-password").value;
  const confirmPass = document.getElementById("signup-confirm-password").value;

  if (pass.length < 8) {
    triggerNotification("Password must be at least 8 characters long.", "error");
    return;
  }

  if (pass !== confirmPass) {
    triggerNotification("Passwords do not match.", "error");
    return;
  }

  if (supabase) {
    try {
      // 1. Sign up user in Supabase Auth
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: email,
        password: pass,
        options: {
          data: {
            name: name,
            university: uni,
            role: state.authRole
          }
        }
      });

      if (authError) throw authError;

      const user = authData.user;

      // 2. Insert Profile row
      const { error: profileError } = await supabase.from('profiles').insert({
        id: user.id,
        name: name,
        university: uni,
        role: state.authRole,
        skills: ["General Studying"],
        xp: 20,
        sessions_completed: 0
      });

      if (profileError) throw profileError;

      // 3. Set local state
      state.currentUser = {
        id: user.id,
        email: email,
        name: name,
        university: uni,
        role: state.authRole,
        skills: ["General Studying"],
        groupsJoined: [],
        sessionsCompleted: 0,
        xp: 20
      };

      triggerNotification(`Account registered successfully! Welcome, ${name}.`, "success");
      document.getElementById("form-signup").reset();
      
      // Start realtime chat channel
      subscribeToRealtimeAll();

      completeAuthNavigation();
      return;
    } catch (e) {
      console.warn("Supabase Auth failed, falling back to offline registration:", e);
      triggerNotification(`Supabase: ${e.message || e}`, "error");
    }
  }

  // Local Offline Fallback
  const newUser = {
    id: `usr_${Date.now()}`,
    email: email,
    name: name,
    university: uni,
    password: pass,
    role: state.authRole,
    skills: ["General Studying"],
    groupsJoined: [],
    sessionsCompleted: 0,
    xp: 20
  };

  mockDb.users.push(newUser);
  state.currentUser = newUser;

  if (state.authRole === "tutor") {
    const newTutor = {
      id: `tut_${Date.now()}`,
      name: name,
      university: uni,
      subjects: ["General Academic Coaching"],
      rating: 5.0,
      reviews: 0,
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80",
      bio: "Newly registered peer tutor. Enthusiastic to guide and collaborate!",
      availability: ["10:00 AM", "02:00 PM"]
    };
    mockDb.tutors.push(newTutor);
  }

  triggerNotification(`Account registered locally (Offline)! Welcome, ${name}.`, "success");
  document.getElementById("form-signup").reset();
  completeAuthNavigation();
}

function handleSocialLogin(provider) {
  const uniName = "Stanford University";
  const name = "Sophia Martinez";
  const email = `${name.toLowerCase().replace(" ", "")}@stanford.edu`;

  let foundUser = mockDb.users.find(u => u.email === email);
  if (!foundUser) {
    foundUser = {
      id: `usr_${Date.now()}`,
      email: email,
      name: name,
      university: uniName,
      password: "password123",
      role: "student",
      skills: ["Machine Learning", "Research"],
      groupsJoined: [],
      sessionsCompleted: 4,
      xp: 50
    };
    mockDb.users.push(foundUser);
  }

  state.currentUser = foundUser;
  triggerNotification(`Successfully connected via ${provider}!`, "success");
  completeAuthNavigation();
}

async function handleLogout() {
  if (supabase) {
    try {
      await supabase.auth.signOut();
      if (chatSubscription) {
        supabase.removeChannel(chatSubscription);
        chatSubscription = null;
      }
      if (bookingsSubscription) {
        supabase.removeChannel(bookingsSubscription);
        bookingsSubscription = null;
      }
      if (membersSubscription) {
        supabase.removeChannel(membersSubscription);
        membersSubscription = null;
      }
    } catch (e) {
      console.warn("Supabase SignOut error:", e);
    }
  }
  state.currentUser = null;
  state.bookedSessions = [];
  clearInterval(state.countdownInterval);
  triggerNotification("Signed out securely.", "info");
  
  document.querySelectorAll(".nav-tab-item").forEach(el => el.classList.remove("active"));
  document.getElementById("tab-home").classList.add("active");

  routeTo("screen-welcome");
}

function triggerForgotPassword() {
  const email = document.getElementById("login-email").value.trim();
  if (!email) {
    triggerNotification("Please enter your academic email address above first.", "error");
    return;
  }
  triggerNotification(`Password recovery link dispatched to ${email}`, "info");
}

// ==========================================
// 6. DASHBOARD CONTROLS (HOME)
// ==========================================

function renderDashboard() {
  if (!state.currentUser) return;

  document.getElementById("dash-username").textContent = state.currentUser.name;
  
  const greetingEl = document.getElementById("dash-greeting-time");
  const hrs = new Date().getHours();
  let greetText = "Good evening,";
  if (hrs < 12) greetText = "Good morning,";
  else if (hrs < 18) greetText = "Good afternoon,";
  greetingEl.textContent = `${greetText} 📚`;

  // Toggle role dashboard UI sections
  const isTutor = state.currentUser.role === 'tutor';
  document.querySelectorAll(".tutor-only").forEach(el => el.style.setProperty("display", isTutor ? "block" : "none", "important"));
  document.querySelectorAll(".student-only").forEach(el => el.style.setProperty("display", isTutor ? "none" : "block", "important"));
  const homeSearch = document.querySelector("#screen-home .search-container");
  if (homeSearch) homeSearch.style.display = isTutor ? "none" : "block";

  if (isTutor) {
    renderTutorDashboardView();
  } else {
    const recommendedContainer = document.getElementById("home-recommended-groups");
    recommendedContainer.innerHTML = "";

    let filtered = mockDb.groups.filter(g => g.college && g.college.toLowerCase() === state.currentUser.university.toLowerCase());
    if (filtered.length === 0) filtered = mockDb.groups;

    filtered.forEach(g => {
      const isJoined = state.currentUser.groupsJoined.includes(g.id);
      const card = document.createElement("div");
      card.className = "group-card";
      card.onclick = () => openGroupDetailDrawer(g.id);
      const membersCount = g.membersCount || 0;
      const hasMember = g.members && g.members.includes(state.currentUser.id);
      const finalCount = membersCount + (isJoined && !hasMember ? 1 : 0);
      card.innerHTML = `
        <div class="group-card-header">
          <span class="group-tag">${g.subject || ""}</span>
          <span class="badge ${isJoined ? 'badge-success' : 'badge-primary'}">${isJoined ? 'Joined' : 'Open'}</span>
        </div>
        <h4>${g.name || "Untitled Group"}</h4>
        <p style="font-size:12px; margin-bottom: 8px;">${g.level || ""} • ${g.semester || ""}</p>
        <div class="group-stats">
          <span>
            <svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
            ${finalCount} peers
          </span>
        </div>
      `;
      recommendedContainer.appendChild(card);
    });

    renderStudentAvailableSessions();
    updateUpcomingSessionCard();
  }
}

function toggleTutorSessionModeFields() {
  const mode = document.getElementById("tutor-session-mode").value;
  const onlineFields = document.getElementById("tutor-session-online-fields");
  const offlineFields = document.getElementById("tutor-session-offline-fields");
  
  if (mode === "Online") {
    onlineFields.style.display = "block";
    offlineFields.style.display = "none";
  } else {
    onlineFields.style.display = "none";
    offlineFields.style.display = "flex";
  }
}

async function handleCreateTutorSession(event) {
  event.preventDefault();
  const subject = document.getElementById("tutor-session-subject").value.trim();
  const day = parseInt(document.getElementById("tutor-session-day").value);
  const time = document.getElementById("tutor-session-time").value.trim();
  const mode = document.getElementById("tutor-session-mode").value;
  const link = document.getElementById("tutor-session-link").value.trim();
  const venueName = document.getElementById("tutor-session-venue-name").value.trim();
  const venueAddress = document.getElementById("tutor-session-venue-address").value.trim();

  const newSession = {
    id: `sess_${Date.now()}`,
    tutorId: state.currentUser.id,
    tutorName: state.currentUser.name,
    userId: null,
    userName: "",
    subjects: [subject],
    day: day,
    time: time,
    mode: mode,
    meetingLink: mode === "Online" ? link : "",
    venueName: mode === "Offline" ? venueName : "",
    venueAddress: mode === "Offline" ? venueAddress : ""
  };

  if (supabase) {
    try {
      const { data, error } = await supabase.from('tutor_bookings').insert({
        tutor_id: state.currentUser.id,
        tutor_name: state.currentUser.name,
        user_id: null,
        user_name: "",
        subjects: [subject],
        day: day,
        time: time,
        mode: mode,
        meeting_link: mode === "Online" ? link : "",
        venue_name: mode === "Offline" ? venueName : "",
        venue_address: mode === "Offline" ? venueAddress : ""
      }).select().single();

      if (!error && data) {
        newSession.id = data.id;
      }
    } catch (e) {
      console.warn("Failed to save tutor session to Supabase, keeping locally:", e);
    }
  }

  mockDb.bookedSessions.push(newSession);
  triggerNotification("Teaching Session Created Successfully!", "success");
  document.getElementById("form-create-session").reset();
  toggleTutorSessionModeFields();
  renderDashboard();
}

function renderTutorDashboardView() {
  const sessionsList = document.getElementById("tutor-sessions-list");
  sessionsList.innerHTML = "";

  const tutorSessions = mockDb.bookedSessions.filter(s => s.tutorId === state.currentUser.id);

  if (tutorSessions.length === 0) {
    sessionsList.innerHTML = `<p style="font-size:12px; color:var(--text-muted); text-align:center; padding:10px 0;">You have not created any teaching sessions yet.</p>`;
  } else {
    tutorSessions.forEach(s => {
      const card = document.createElement("div");
      card.className = "card";
      card.style.padding = "14px";
      card.style.display = "flex";
      card.style.flexDirection = "column";
      card.style.gap = "8px";

      const hasStudent = s.userId && s.userId.trim() !== "";
      const studentInfo = hasStudent ? `Enrolled Student: <strong>${s.userName}</strong>` : `<span style="color:var(--secondary);">Open (No peer enrolled yet)</span>`;

      let detailHtml = "";
      if (s.mode === "Online") {
        detailHtml = `
          <div class="input-group" style="margin: 0;">
            <label class="input-label" style="font-size: 11px;">Meeting Link</label>
            <div style="display:flex; gap:6px;">
              <input type="url" id="edit-link-${s.id}" class="input-field" value="${s.meetingLink || ""}" placeholder="https://meet.google.com/..." style="flex:1; padding:6px 10px; font-size:12px; margin:0; border-radius:var(--radius-sm);">
              <button class="btn btn-primary" onclick="handleSaveTutorSessionLink('${s.id}')" style="padding:6px 10px; font-size:11px; border-radius:var(--radius-sm);">Save</button>
            </div>
          </div>
        `;
      } else {
        detailHtml = `
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div class="input-group" style="margin: 0;">
              <label class="input-label" style="font-size: 11px;">Venue Name</label>
              <input type="text" id="edit-venue-${s.id}" class="input-field" value="${s.venueName || ""}" placeholder="Library Rm 2" style="padding:6px 10px; font-size:12px; margin:0; border-radius:var(--radius-sm);">
            </div>
            <div class="input-group" style="margin: 0;">
              <label class="input-label" style="font-size: 11px;">Address</label>
              <div style="display:flex; gap:6px;">
                <input type="text" id="edit-address-${s.id}" class="input-field" value="${s.venueAddress || ""}" placeholder="123 Campus Rd" style="flex:1; padding:6px 10px; font-size:12px; margin:0; border-radius:var(--radius-sm);">
                <button class="btn btn-primary" onclick="handleSaveTutorSessionVenue('${s.id}')" style="padding:6px 10px; font-size:11px; border-radius:var(--radius-sm);">Save</button>
              </div>
            </div>
          </div>
        `;
      }

      card.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span class="badge badge-success">${s.mode}</span>
          <span style="font-size:11px; color:var(--text-muted);">May ${s.day} @ ${s.time}</span>
        </div>
        <h4 style="font-size:14px; margin:0;">${s.subjects.join(", ")}</h4>
        <p style="font-size:12px; margin:0; color:var(--text-muted);">${studentInfo}</p>
        <div style="margin-top:6px; border-top:1px solid var(--border-color); padding-top:10px;">
          ${detailHtml}
        </div>
      `;
      sessionsList.appendChild(card);
    });
  }

  // Render Groups I Moderate
  const groupsList = document.getElementById("tutor-groups-list");
  groupsList.innerHTML = "";

  const tutorGroups = mockDb.groups.filter(g => g.college && g.college.toLowerCase() === state.currentUser.university.toLowerCase());

  if (tutorGroups.length === 0) {
    groupsList.innerHTML = `<p style="font-size:12px; color:var(--text-muted); text-align:center; padding:10px 0;">No groups available in your college to manage.</p>`;
  } else {
    tutorGroups.forEach(g => {
      const card = document.createElement("div");
      card.className = "card";
      card.style.padding = "14px";
      card.style.display = "flex";
      card.style.justifyContent = "space-between";
      card.style.alignItems = "center";
      card.innerHTML = `
        <div>
          <span class="badge badge-primary">${g.subject}</span>
          <h4 style="font-size:14px; margin:4px 0 0 0;">${g.name}</h4>
        </div>
        <button class="btn btn-outline" onclick="openGroupDetailDrawer('${g.id}')" style="padding:6px 12px; font-size:11px; border-radius:var(--radius-sm);">Moderate Chat</button>
      `;
      groupsList.appendChild(card);
    });
  }
}

async function handleSaveTutorSessionLink(sessionId) {
  const link = document.getElementById(`edit-link-${sessionId}`).value.trim();
  await updateSessionDetails(sessionId, { meetingLink: link });
}

async function handleSaveTutorSessionVenue(sessionId) {
  const venue = document.getElementById(`edit-venue-${sessionId}`).value.trim();
  const address = document.getElementById(`edit-address-${sessionId}`).value.trim();
  await updateSessionDetails(sessionId, { venueName: venue, venueAddress: address });
}

function renderStudentAvailableSessions() {
  const container = document.getElementById("student-browse-sessions-container");
  container.innerHTML = "";

  const openSessions = mockDb.bookedSessions.filter(s => 
    (!s.userId || s.userId.trim() === "") && 
    s.tutorId !== state.currentUser.id
  );

  if (openSessions.length === 0) {
    container.innerHTML = `<p style="font-size:12px; color:var(--text-muted); text-align:center; padding:10px 0;">No teaching sessions available right now. Check back later!</p>`;
  } else {
    openSessions.forEach(s => {
      const card = document.createElement("div");
      card.className = "card";
      card.style.padding = "14px";
      card.style.display = "flex";
      card.style.justifyContent = "space-between";
      card.style.alignItems = "center";

      let locInfo = "";
      if (s.mode === "Online") {
        locInfo = `Online Session`;
      } else {
        locInfo = s.venueName ? `@ ${s.venueName}` : `Offline Session`;
      }

      card.innerHTML = `
        <div>
          <span class="badge ${s.mode === 'Online' ? 'badge-success' : 'badge-primary'}">${s.mode}</span>
          <h4 style="font-size:14px; margin:4px 0 2px 0;">${s.subjects[0]} with ${s.tutorName}</h4>
          <p style="font-size:11px; color:var(--text-muted); margin:0;">May ${s.day} @ ${s.time} • ${locInfo}</p>
        </div>
        <button class="btn btn-primary" onclick="joinTutorSession('${s.id}')" style="padding:8px 12px; font-size:11px; border-radius:var(--radius-sm);">Join</button>
      `;
      container.appendChild(card);
    });
  }
}

async function joinTutorSession(sessionId) {
  const session = mockDb.bookedSessions.find(s => s.id === sessionId);
  if (!session) return;

  session.userId = state.currentUser.id;
  session.userName = state.currentUser.name;

  if (supabase) {
    try {
      await supabase.from('tutor_bookings').update({
        user_id: state.currentUser.id,
        user_name: state.currentUser.name
      }).eq('id', sessionId);
    } catch (e) {
      console.warn("Failed to join session in Supabase:", e);
    }
  }

  const chatRoomId = getSessionChatRoomId(session);
  const chatExists = mockDb.chatHubs.some(c => c.id === chatRoomId);
  if (!chatExists) {
    mockDb.chatHubs.push({
      id: chatRoomId,
      name: `Tutor ${session.tutorName}`,
      isGroup: false,
      avatar: session.tutorId ? "" : "",
      members: [state.currentUser.id, session.tutorId],
      messages: []
    });
  }

  triggerNotification(`Enrolled in session: ${session.subjects[0]} with ${session.tutorName}!`, "success");
  renderDashboard();
}

async function updateSessionDetails(sessionId, fieldUpdates) {
  const session = mockDb.bookedSessions.find(s => s.id === sessionId);
  if (!session) return;

  Object.assign(session, fieldUpdates);

  if (supabase) {
    try {
      const updatePayload = {};
      if ('meetingLink' in fieldUpdates) updatePayload.meeting_link = fieldUpdates.meetingLink;
      if ('venueName' in fieldUpdates) updatePayload.venue_name = fieldUpdates.venueName;
      if ('venueAddress' in fieldUpdates) updatePayload.venue_address = fieldUpdates.venueAddress;
      
      await supabase.from('tutor_bookings').update(updatePayload).eq('id', sessionId);
    } catch (e) {
      console.warn("Failed to update session details in Supabase:", e);
    }
  }

  triggerNotification("Session details updated!", "success");
  renderDashboard();
}

function updateUpcomingSessionCard() {
  const upcomingText = document.getElementById("home-upcoming-text");
  const timerContainer = document.getElementById("home-upcoming-timer");

  clearInterval(state.countdownInterval);

  // Filter booked sessions where this student is enrolled
  const mySessions = mockDb.bookedSessions.filter(s => s.userId === state.currentUser.id);

  if (mySessions.length === 0) {
    upcomingText.textContent = "No study sessions booked yet. Find a tutor or join a group session!";
    timerContainer.style.display = "none";
    return;
  }

  const session = mySessions[mySessions.length - 1];
  
  let modeInfo = `<strong>Mode:</strong> ${session.mode}`;
  let joinBtnHtml = "";
  if (session.mode === "Online") {
    if (session.meetingLink) {
      modeInfo += `<br><strong>Link:</strong> <a href="${session.meetingLink}" target="_blank" style="color:#ffffff; text-decoration:underline;">${session.meetingLink}</a>`;
      joinBtnHtml = `<a href="${session.meetingLink}" target="_blank" class="btn btn-primary" style="margin-top: 10px; text-decoration: none; display: inline-block; color: white; background: #ffffff; color: var(--primary); font-weight:700; padding:8px 16px; border-radius:var(--radius-md); font-size:12px; box-shadow: var(--shadow-sm);">Join Session</a>`;
    } else {
      modeInfo += `<br><em>Link will be shared by tutor</em>`;
    }
  } else {
    const vName = session.venueName || "Venue not set yet";
    const vAddr = session.venueAddress || "";
    modeInfo += `<br><strong>Location:</strong> ${vName}${vAddr ? ' (' + vAddr + ')' : ''}`;
  }

  upcomingText.innerHTML = `
    <strong>1-on-1 Session with ${session.tutorName}</strong><br>
    Topic: ${session.subjects.join(", ")}<br>
    Schedule: May ${session.day}, at ${session.time}<br>
    ${modeInfo}
    ${joinBtnHtml}
  `;
  timerContainer.style.display = "flex";

  let totalSec = 2535;
  
  state.countdownInterval = setInterval(() => {
    if (totalSec <= 0) {
      clearInterval(state.countdownInterval);
      timerContainer.innerHTML = `<span style="color: var(--status-success); font-weight:700;">Active Now!</span>`;
      return;
    }
    totalSec--;
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    
    const displayH = h < 10 ? "0" + h : h;
    const displayM = m < 10 ? "0" + m : m;
    const displayS = s < 10 ? "0" + s : s;

    timerContainer.innerHTML = `${displayH}h ${displayM}m ${displayS}s <span style="font-size: 11px; font-weight: 500; opacity: 0.8;">starts soon</span>`;
  }, 1000);
}

function handleHomeSearch(val) {
  const searchVal = val.toLowerCase().trim();
  if (!searchVal) {
    renderDashboard();
    return;
  }

  const recommendedContainer = document.getElementById("home-recommended-groups");
  recommendedContainer.innerHTML = "";

  const matchedGroups = mockDb.groups.filter(g => 
    g.name.toLowerCase().includes(searchVal) || 
    g.subject.toLowerCase().includes(searchVal) ||
    g.desc.toLowerCase().includes(searchVal)
  );

  if (matchedGroups.length === 0) {
    recommendedContainer.innerHTML = `<p style="padding:10px; font-size:13px; color:var(--text-muted);">No study groups found matching your query.</p>`;
  } else {
    matchedGroups.forEach(g => {
      const isJoined = state.currentUser.groupsJoined.includes(g.id);
      const card = document.createElement("div");
      card.className = "group-card";
      card.onclick = () => openGroupDetailDrawer(g.id);
      card.innerHTML = `
        <div class="group-card-header">
          <span class="group-tag">${g.subject}</span>
          <span class="badge badge-primary">${isJoined ? 'Joined' : 'Open'}</span>
        </div>
        <h4>${g.name}</h4>
        <p style="font-size:12px; margin-bottom: 8px;">${g.level} • ${g.semester}</p>
      `;
      recommendedContainer.appendChild(card);
    });
  }
}

function handlePillSearch(topic) {
  const searchField = document.getElementById("home-search");
  searchField.value = topic;
  handleHomeSearch(topic);
  searchField.scrollIntoView({ behavior: 'smooth' });
}

// ==========================================
// 7. STUDY GROUPS VIEW CONTROLS
// ==========================================

let activeGroupFilter = "all";

function renderGroupsPage() {
  if (!state.currentUser) return;
  const container = document.getElementById("groups-list-container");
  container.innerHTML = "";

  let list = mockDb.groups;
  
  const searchVal = document.getElementById("group-search").value.toLowerCase().trim();
  if (searchVal) {
    list = list.filter(g => 
      (g.name && g.name.toLowerCase().includes(searchVal)) ||
      (g.subject && g.subject.toLowerCase().includes(searchVal)) ||
      (g.college && g.college.toLowerCase().includes(searchVal))
    );
  }

  if (activeGroupFilter !== "all") {
    list = list.filter(g => g.semester === activeGroupFilter || g.level === activeGroupFilter);
  }

  if (list.length === 0) {
    container.innerHTML = `<p style="text-align:center; padding:30px 10px; color:var(--text-muted); font-size:13px;">No study groups matching requirements.</p>`;
    return;
  }

  list.forEach(g => {
    const isJoined = state.currentUser.groupsJoined.includes(g.id);
    const card = document.createElement("div");
    card.className = "card";
    card.style.display = "flex";
    card.style.justifyContent = "space-between";
    card.style.alignItems = "center";
    card.style.padding = "16px";
    card.innerHTML = `
      <div onclick="openGroupDetailDrawer('${g.id}')" style="flex:1; cursor:pointer;">
        <span class="badge badge-primary" style="margin-bottom:6px;">${g.subject || ""}</span>
        <h4 style="font-size:14px; margin-bottom:4px;">${g.name || "Untitled Group"}</h4>
        <p style="font-size:11px;">${g.college || ""} • ${g.semester || ""}</p>
      </div>
      <button class="btn ${isJoined ? 'btn-secondary' : 'btn-primary'}" onclick="toggleGroupJoin('${g.id}', event)" style="padding: 10px 14px; font-size: 12px; border-radius: var(--radius-md);">
        ${isJoined ? 'Leave' : 'Join'}
      </button>
    `;
    container.appendChild(card);
  });
}

function filterGroups(filterType, element) {
  activeGroupFilter = filterType;
  
  element.parentNode.querySelectorAll(".skill-pill").forEach(el => {
    el.classList.remove("active");
    el.style.background = "";
    el.style.color = "";
  });
  element.classList.add("active");
  element.style.background = "var(--primary)";
  element.style.color = "#fff";

  renderGroupsPage();
}

function handleGroupSearch(val) {
  renderGroupsPage();
}

let activeDrawerGroupId = null;

function openGroupDetailDrawer(groupId) {
  const g = mockDb.groups.find(item => item.id === groupId);
  if (!g) return;

  activeDrawerGroupId = groupId;
  const isJoined = state.currentUser.groupsJoined.includes(groupId);
  const hasMember = g.members && g.members.includes(state.currentUser.id);
  const membersCount = g.membersCount || 0;
  const finalCount = membersCount + (isJoined && !hasMember ? 1 : 0);

  document.getElementById("group-detail-title").textContent = g.name || "Untitled Group";
  document.getElementById("group-detail-subject").textContent = g.subject || "";
  document.getElementById("group-detail-semester").textContent = g.semester || "";
  document.getElementById("group-detail-level").textContent = g.level || "";
  document.getElementById("group-detail-desc").textContent = g.desc || "";
  document.getElementById("group-detail-college").textContent = g.college || "";
  document.getElementById("group-detail-schedule").textContent = g.schedule || "";
  document.getElementById("group-detail-members").textContent = `${finalCount} peers active`;

  const joinBtn = document.getElementById("btn-join-group");
  joinBtn.textContent = isJoined ? "Leave Study Group" : "Join Study Group";
  joinBtn.className = isJoined ? "btn btn-secondary" : "btn btn-primary";
  joinBtn.onclick = () => {
    toggleGroupJoin(groupId);
    openGroupDetailDrawer(groupId);
  };

  renderGroupDiscussions(groupId);

  document.getElementById("drawer-overlay").classList.add("active");
  document.getElementById("drawer-group-detail").classList.add("active");
}

async function openHashtagGroup(topicName) {
  if (!state.currentUser) {
    triggerNotification("Please sign in or sign up first!", "info");
    routeTo("screen-login");
    return;
  }
  let g = mockDb.groups.find(group => 
    (group.name && group.name.toLowerCase().includes(topicName.toLowerCase())) || 
    (group.subject && group.subject.toLowerCase() === topicName.toLowerCase()) ||
    (group.subject && group.subject.replace(/#/g, '').toLowerCase() === topicName.replace(/\s+/g, '').toLowerCase())
  );
  if (!g) {
    const newId = `grp_${Date.now()}`;
    g = {
      id: newId,
      name: `${topicName} Discussion`,
      subject: `#${topicName.replace(/\s+/g, '')}`,
      semester: "All Semesters",
      level: "All Levels",
      college: state.currentUser.university,
      schedule: "Self-Paced",
      desc: `Dedicated discussion group for #${topicName.replace(/\s+/g, '')}`,
      membersCount: 1,
      members: [state.currentUser.id]
    };

    if (supabase) {
      try {
        const { data: groupData, error: groupErr } = await supabase.from('study_groups').insert({
          name: g.name,
          subject: g.subject,
          semester: g.semester,
          level: g.level,
          college: g.college,
          schedule: g.schedule,
          description: g.desc,
          members_count: 1,
          created_by: state.currentUser.id
        }).select().single();

        if (!groupErr && groupData) {
          g.id = groupData.id;
          await supabase.from('group_members').insert({
            group_id: g.id,
            user_id: state.currentUser.id
          });
        }
      } catch (e) {
        console.warn("Failed to auto-create group in Supabase, keeping locally:", e);
      }
    }

    mockDb.groups.push(g);
    if (!state.currentUser.groupsJoined.includes(g.id)) {
      state.currentUser.groupsJoined.push(g.id);
    }

    mockDb.chatHubs.push({
      id: `chat_${g.id}`,
      name: g.name,
      isGroup: true,
      avatar: "",
      members: [state.currentUser.id],
      messages: [
        { senderName: "System", text: `Welcome to the auto-created discussion channel for #${topicName}!`, time: "Just Now", isBot: true }
      ]
    });
    
    triggerNotification(`Created new group for #${topicName}!`, "success");
    renderGroupsPage();
    renderDashboard();
  }

  openGroupDetailDrawer(g.id);
}

async function handleAddGroupPost(groupId) {
  const inputEl = document.getElementById("new-post-text");
  const text = inputEl.value.trim();
  if (!text) return;

  const newPost = {
    id: `post_${Date.now()}`,
    groupId: groupId,
    userId: state.currentUser.id,
    userName: state.currentUser.name,
    createdAt: new Date().toISOString(),
    text: text
  };

  if (supabase) {
    try {
      const { data, error } = await supabase.from('group_posts').insert({
        group_id: groupId,
        user_id: state.currentUser.id,
        user_name: state.currentUser.name,
        text: text
      }).select().single();

      if (!error && data) {
        newPost.id = data.id;
      }
    } catch (e) {
      console.warn("Failed to insert group post in Supabase, keeping locally:", e);
    }
  }

  mockDb.groupPosts.push(newPost);
  inputEl.value = "";
  renderGroupDiscussions(groupId);
}

async function handleAddGroupComment(postId, groupId) {
  const inputEl = document.getElementById(`new-comment-text-${postId}`);
  const text = inputEl.value.trim();
  if (!text) return;

  const newComment = {
    id: `comment_${Date.now()}`,
    postId: postId,
    userId: state.currentUser.id,
    userName: state.currentUser.name,
    createdAt: new Date().toISOString(),
    text: text
  };

  if (supabase) {
    try {
      const { data, error } = await supabase.from('group_comments').insert({
        post_id: postId,
        user_id: state.currentUser.id,
        user_name: state.currentUser.name,
        text: text
      }).select().single();

      if (!error && data) {
        newComment.id = data.id;
      }
    } catch (e) {
      console.warn("Failed to insert group comment in Supabase, keeping locally:", e);
    }
  }

  mockDb.groupComments.push(newComment);
  inputEl.value = "";
  renderGroupDiscussions(groupId);
}

async function handleDeleteGroupPost(postId, groupId) {
  mockDb.groupPosts = mockDb.groupPosts.filter(p => p.id !== postId);
  mockDb.groupComments = mockDb.groupComments.filter(c => c.postId !== postId);

  if (supabase) {
    try {
      await supabase.from('group_posts').delete().eq('id', postId);
      await supabase.from('group_comments').delete().eq('post_id', postId);
    } catch (e) {
      console.warn("Failed to delete post in Supabase:", e);
    }
  }

  triggerNotification("Post deleted by moderator.", "info");
  renderGroupDiscussions(groupId);
}

async function handleDeleteGroupComment(commentId, groupId) {
  mockDb.groupComments = mockDb.groupComments.filter(c => c.id !== commentId);

  if (supabase) {
    try {
      await supabase.from('group_comments').delete().eq('id', commentId);
    } catch (e) {
      console.warn("Failed to delete comment in Supabase:", e);
    }
  }

  triggerNotification("Comment deleted by moderator.", "info");
  renderGroupDiscussions(groupId);
}

function renderGroupDiscussions(groupId) {
  const container = document.getElementById("group-detail-discussions");
  if (!container) return;

  const isJoined = state.currentUser.groupsJoined.includes(groupId);
  const posts = mockDb.groupPosts.filter(p => p.groupId === groupId);

  let html = `
    <h4 style="font-size: 14px; margin-bottom: 12px; color: var(--primary);">Group Discussions</h4>
  `;

  if (isJoined) {
    html += `
      <div style="margin-bottom: 16px;">
        <textarea id="new-post-text" class="input-field" placeholder="Share a study question or tip..." style="width: 100%; min-height: 50px; padding: 10px; font-size: 13px; margin-bottom: 8px; font-family: var(--font-family); border-radius: var(--radius-md);"></textarea>
        <button class="btn btn-primary" onclick="handleAddGroupPost('${groupId}')" style="width: 100%; padding: 8px; font-size: 12px;">Post to Group</button>
      </div>
    `;
  } else {
    html += `
      <p style="font-size: 12px; color: var(--text-muted); margin-bottom: 16px;">Join this group to participate in discussions.</p>
    `;
  }

  if (posts.length === 0) {
    html += `<p style="font-size: 12px; color: var(--text-muted); text-align: center; padding: 10px 0;">No posts yet. Start the conversation!</p>`;
  } else {
    html += `<div style="display: flex; flex-direction: column; gap: 12px;">`;
    posts.forEach(post => {
      const isPostAuthor = post.userId === state.currentUser.id;
      const canDeletePost = state.currentUser.role === 'tutor' || state.currentUser.role === 'admin' || isPostAuthor;
      const postComments = mockDb.groupComments.filter(c => c.postId === post.id);

      html += `
        <div class="post-card" style="border: 1px solid var(--border-color); padding: 12px; border-radius: var(--radius-md); background: var(--bg-app);">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 6px;">
            <strong>${post.userName}</strong>
            ${canDeletePost ? `<span onclick="handleDeleteGroupPost('${post.id}', '${groupId}')" style="cursor: pointer; font-size: 11px; color: var(--status-danger); font-weight: 700;">Delete</span>` : ""}
          </div>
          <p style="font-size: 13px; margin-bottom: 8px; color: var(--text-main); word-break: break-word;">${post.text}</p>
          
          <!-- Comments List -->
          <div style="border-left: 2px solid var(--border-color); padding-left: 10px; margin-left: 5px; display: flex; flex-direction: column; gap: 8px; margin-bottom: 8px;">
      `;

      postComments.forEach(comment => {
        const isCommentAuthor = comment.userId === state.currentUser.id;
        const canDeleteComment = state.currentUser.role === 'tutor' || state.currentUser.role === 'admin' || isCommentAuthor;
        
        html += `
          <div style="font-size: 12px; padding: 4px 0;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2px;">
              <strong>${comment.userName}</strong>
              ${canDeleteComment ? `<span onclick="handleDeleteGroupComment('${comment.id}', '${groupId}')" style="cursor: pointer; font-size: 10px; color: var(--status-danger); font-weight: 700;">Delete</span>` : ""}
            </div>
            <span style="color: var(--text-muted); word-break: break-word;">${comment.text}</span>
          </div>
        `;
      });

      html += `</div>`;

      if (isJoined) {
        html += `
          <div style="display: flex; gap: 6px; margin-top: 8px;">
            <input type="text" id="new-comment-text-${post.id}" class="input-field" placeholder="Reply..." style="flex: 1; padding: 6px 10px; font-size: 12px; margin: 0; border-radius: var(--radius-md);">
            <button class="btn btn-outline" onclick="handleAddGroupComment('${post.id}', '${groupId}')" style="padding: 6px 10px; font-size: 11px; border-radius: var(--radius-md);">Reply</button>
          </div>
        `;
      }

      html += `</div>`;
    });
    html += `</div>`;
  }

  container.innerHTML = html;
}

async function toggleGroupJoin(groupId, event) {
  if (event) event.stopPropagation();
  if (!state.currentUser) return;

  const isJoined = state.currentUser.groupsJoined.includes(groupId);
  const group = mockDb.groups.find(g => g.id === groupId);
  if (!group) return;

  if (!group.members) group.members = [];
  if (typeof group.membersCount !== "number") group.membersCount = group.members.length;

  if (isJoined) {
    state.currentUser.groupsJoined = state.currentUser.groupsJoined.filter(id => id !== groupId);
    group.membersCount = Math.max(0, group.membersCount - 1);
    group.members = group.members.filter(uid => uid !== state.currentUser.id);
    
    if (supabase) {
      try {
        await supabase.from('group_members').delete().eq('group_id', groupId).eq('user_id', state.currentUser.id);
        await supabase.from('study_groups').update({ members_count: group.membersCount }).eq('id', groupId);
      } catch (e) {
        console.warn("Supabase junction delete failed:", e);
      }
    }
    
    triggerNotification(`Left study group: ${group.name || "Group"}`, "info");
  } else {
    state.currentUser.groupsJoined.push(groupId);
    group.membersCount++;
    group.members.push(state.currentUser.id);

    if (supabase) {
      try {
        await supabase.from('group_members').insert({ group_id: groupId, user_id: state.currentUser.id });
        await supabase.from('study_groups').update({ members_count: group.membersCount }).eq('id', groupId);
      } catch (e) {
        console.warn("Supabase junction insert failed:", e);
      }
    }

    const chatExists = mockDb.chatHubs.some(c => c.id === `chat_${groupId}`);
    if (!chatExists) {
      mockDb.chatHubs.push({
        id: `chat_${groupId}`,
        name: group.name || "Study Group Chat",
        isGroup: true,
        avatar: "",
        members: [state.currentUser.id],
        messages: []
      });
    }
    triggerNotification(`Joined study group: ${group.name || "Group"}`, "success");
  }
  renderGroupsPage();
  renderDashboard();
}

async function handleCreateGroup(event) {
  event.preventDefault();
  const name = document.getElementById("new-group-name").value.trim();
  const sub = document.getElementById("new-group-subject").value.trim();
  const sem = document.getElementById("new-group-semester").value;
  const lvl = document.getElementById("new-group-level").value;
  const sched = document.getElementById("new-group-schedule").value.trim();
  const desc = document.getElementById("new-group-desc").value.trim();

  const newGroup = {
    id: `grp_${Date.now()}`,
    name: name,
    subject: sub,
    semester: sem,
    level: lvl,
    college: state.currentUser.university,
    schedule: sched,
    desc: desc,
    membersCount: 1,
    members: [state.currentUser.id]
  };

  if (supabase) {
    try {
      // Insert study group into Supabase
      const { data: groupData, error: groupErr } = await supabase.from('study_groups').insert({
        name: name,
        subject: sub,
        semester: sem,
        level: lvl,
        college: state.currentUser.university,
        schedule: sched,
        description: desc,
        members_count: 1,
        created_by: state.currentUser.id
      }).select().single();

      if (groupErr) throw groupErr;

      // Add member junction
      await supabase.from('group_members').insert({
        group_id: groupData.id,
        user_id: state.currentUser.id
      });

      // Use the Supabase UUID instead of temp timestamp ID
      newGroup.id = groupData.id;
    } catch (e) {
      console.warn("Failed to create study group in Supabase, creating locally:", e);
    }
  }

  mockDb.groups.push(newGroup);
  state.currentUser.groupsJoined.push(newGroup.id);

  mockDb.chatHubs.push({
    id: `chat_${newGroup.id}`,
    name: name,
    isGroup: true,
    avatar: "",
    members: [state.currentUser.id, "usr_bot1"],
    messages: [
      { senderName: "System", text: `Welcome to your new study channel for ${name}!`, time: "Just Now", isBot: true }
    ]
  });

  triggerNotification("Study group launched successfully!", "success");
  closeAllDrawers();
  document.getElementById("form-create-group").reset();
  renderGroupsPage();
}

// ==========================================
// 8. PEER TUTORING BOOKING SYSTEM
// ==========================================

function renderTutorsPage() {
  const container = document.getElementById("tutors-grid-container");
  container.innerHTML = "";

  let list = mockDb.tutors;

  const searchVal = document.getElementById("tutor-search").value.toLowerCase().trim();
  if (searchVal) {
    list = list.filter(t => 
      t.name.toLowerCase().includes(searchVal) ||
      t.subjects.some(sub => sub.toLowerCase().includes(searchVal)) ||
      t.university.toLowerCase().includes(searchVal)
    );
  }

  list.forEach(t => {
    const card = document.createElement("div");
    card.className = "tutor-card";
    card.innerHTML = `
      <img src="${t.avatar}" class="tutor-avatar" alt="${t.name}">
      <div class="tutor-info">
        <h4>${t.name}</h4>
        <p style="font-weight:600; color:var(--primary); font-size:11px; margin-bottom:4px;">${t.subjects.join(", ")}</p>
        <p style="font-size:11px; margin-bottom:4px; max-width: 220px; text-overflow:ellipsis; overflow:hidden; white-space:nowrap;">${t.bio}</p>
        <div class="tutor-meta">
          <span class="tutor-rating">
            <svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
            ${t.rating} (${t.reviews} reviews)
          </span>
          <div style="display: flex; gap: 8px;">
            <button class="btn btn-outline" onclick="openDirectMessage('${t.id}', '${t.name}', '${t.avatar}')" style="padding:8px 12px; font-size:11px; border-radius: var(--radius-sm);">
              Message
            </button>
            <button class="btn btn-primary" onclick="openBookingDrawer('${t.id}')" style="padding:8px 12px; font-size:11px; border-radius: var(--radius-sm);">
              Book Session
            </button>
          </div>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

function openDirectMessage(otherUserId, otherUserName, otherUserAvatar) {
  if (!state.currentUser) {
    triggerNotification("Please sign in to message tutors.", "info");
    routeTo("screen-login");
    return;
  }

  const isTutor = state.currentUser.role === 'tutor';
  const studentId = isTutor ? otherUserId : state.currentUser.id;
  const tutorId = isTutor ? state.currentUser.id : otherUserId;
  const roomId = `chat_dm_${studentId}_${tutorId}`;

  openChatRoom(roomId);
}

function handleTutorSearch(val) {
  renderTutorsPage();
}

function openBookingDrawer(tutorId) {
  const t = mockDb.tutors.find(item => item.id === tutorId);
  if (!t) return;

  state.selectedBookingTutor = t;
  state.selectedBookingDay = null;
  state.selectedBookingTime = null;

  document.getElementById("booking-drawer-title").textContent = `Book Session with ${t.name}`;
  document.getElementById("booking-tutor-img").src = t.avatar;
  document.getElementById("booking-tutor-name").textContent = t.name;
  document.getElementById("booking-tutor-focus").textContent = t.subjects.join(", ");

  const slotContainer = document.getElementById("booking-time-slots");
  slotContainer.innerHTML = "";
  t.availability.forEach(slot => {
    const el = document.createElement("div");
    el.className = "time-slot";
    el.textContent = slot;
    el.onclick = () => selectTimeSlot(el, slot);
    slotContainer.appendChild(el);
  });

  document.querySelectorAll(".calendar-day").forEach(el => el.classList.remove("selected"));

  document.getElementById("drawer-overlay").classList.add("active");
  document.getElementById("drawer-tutor-booking").classList.add("active");
}

function selectCalendarDay(el, day) {
  document.querySelectorAll(".calendar-day").forEach(dayEl => dayEl.classList.remove("selected"));
  el.classList.add("selected");
  state.selectedBookingDay = day;
}

function selectTimeSlot(el, slot) {
  document.querySelectorAll(".time-slot").forEach(slotEl => slotEl.classList.remove("selected"));
  el.classList.add("selected");
  state.selectedBookingTime = slot;
}

async function confirmTutorBooking() {
  if (!state.selectedBookingDay) {
    triggerNotification("Please select a study date on the calendar.", "error");
    return;
  }
  if (!state.selectedBookingTime) {
    triggerNotification("Please select an available study time slot.", "error");
    return;
  }

  const tutor = state.selectedBookingTutor;
  const mode = document.getElementById("booking-session-mode").value || "Online";

  const newSession = {
    id: `sess_${Date.now()}`,
    tutorId: tutor.id,
    tutorName: tutor.name,
    userId: state.currentUser.id,
    userName: state.currentUser.name,
    subjects: tutor.subjects,
    day: state.selectedBookingDay,
    time: state.selectedBookingTime,
    mode: mode,
    meetingLink: "",
    venueName: "",
    venueAddress: ""
  };

  if (supabase) {
    try {
      const { data, error } = await supabase.from('tutor_bookings').insert({
        tutor_id: tutor.id,
        tutor_name: tutor.name,
        user_id: state.currentUser.id,
        user_name: state.currentUser.name,
        subjects: tutor.subjects,
        day: state.selectedBookingDay,
        time: state.selectedBookingTime,
        mode: mode,
        meeting_link: "",
        venue_name: "",
        venue_address: ""
      }).select().single();

      if (!error && data) {
        newSession.id = data.id;
      }
    } catch (e) {
      console.warn("Failed to save booking to Supabase, keeping locally:", e);
    }
  }

  mockDb.bookedSessions.push(newSession);

  const chatRoomId = getSessionChatRoomId(newSession);
  const chatExists = mockDb.chatHubs.some(c => c.id === chatRoomId);
  if (!chatExists) {
    mockDb.chatHubs.push({
      id: chatRoomId,
      name: `Tutor ${tutor.name}`,
      isGroup: false,
      avatar: tutor.avatar,
      members: [state.currentUser.id, tutor.id],
      messages: []
    });
  }

  triggerNotification(`Study Session Booked with ${tutor.name}!`, "success");
  closeAllDrawers();
  
  renderDashboard();
}

// ==========================================
// 9. CHAT & COLLABORATION HUBS
// ==========================================

function renderChatHub() {
  if (!state.currentUser) return;

  const container = document.getElementById("chat-hub-list-container");
  container.innerHTML = "";

  const roomMap = new Map();
  const isTutor = state.currentUser.role === 'tutor';

  // 1. Group chats (only for student users)
  if (!isTutor) {
    const joinedGroups = state.currentUser.groupsJoined || [];
    joinedGroups.forEach(gId => {
      const chatRoomId = `chat_${gId}`;
      let room = mockDb.chatHubs.find(c => c.id === chatRoomId);
      if (!room) {
        const group = mockDb.groups.find(g => g.id === gId);
        room = {
          id: chatRoomId,
          name: group ? group.name : "Study Group Chat",
          isGroup: true,
          avatar: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=150&auto=format&fit=crop&q=80",
          members: [state.currentUser.id],
          messages: []
        };
        mockDb.chatHubs.push(room);
      }
      roomMap.set(room.id, room);
    });
  }

  // 2. Session chats (Tutor bookings)
  const sessionRooms = mockDb.bookedSessions.filter(s => s.userId === state.currentUser.id || s.tutorId === state.currentUser.id);
  sessionRooms.forEach(s => {
    const chatRoomId = getSessionChatRoomId(s);
    let room = mockDb.chatHubs.find(c => c.id === chatRoomId);
    const otherName = isTutor ? s.userName || "Student" : s.tutorName || "Tutor";
    const roomName = isTutor ? `Session with ${otherName}` : `Tutor ${otherName}`;

    // Resolve avatar dynamically
    let avatar = "";
    if (isTutor) {
      const student = mockDb.users.find(u => u.id === s.userId);
      avatar = student ? student.avatar_url || student.avatarUrl || "" : "";
    } else {
      const tutor = mockDb.tutors.find(t => t.id === s.tutorId);
      avatar = tutor ? tutor.avatar || "" : "";
    }

    if (!room) {
      room = {
        id: chatRoomId,
        name: roomName,
        isGroup: false,
        avatar: avatar,
        members: [s.tutorId, s.userId].filter(Boolean),
        messages: []
      };
      mockDb.chatHubs.push(room);
    } else {
      room.name = roomName;
      if (avatar) room.avatar = avatar;
    }

    roomMap.set(room.id, room);
  });

  // 3. DM chats and other authorized rooms in mockDb.chatHubs
  mockDb.chatHubs.forEach(room => {
    if (isAuthorizedChatRoom(room.id) && !roomMap.has(room.id)) {
      roomMap.set(room.id, room);
    }
  });

  // Get conversations list
  let userChats = Array.from(roomMap.values());

  // Hide empty conversations per user requirements
  userChats = userChats.filter(c => c.messages && c.messages.length > 0);

  if (userChats.length === 0) {
    container.innerHTML = `<p style="text-align:center; padding:30px; color:var(--text-muted); font-size:13px;">No Active Conversations</p>`;
    return;
  }

  // Sort conversations by latest activity (timestamp of latest message)
  userChats.sort((a, b) => {
    const aLast = a.messages[a.messages.length - 1];
    const bLast = b.messages[b.messages.length - 1];
    return new Date(bLast.createdAt || 0) - new Date(aLast.createdAt || 0);
  });

  // Render conversations
  userChats.forEach(c => {
    const lastMsg = c.messages[c.messages.length - 1];
    
    // Resolve dynamic name and avatar for display
    let dispName = c.name;
    let avatar = c.avatar;

    if (c.id.startsWith('chat_dm_')) {
      const parts = c.id.replace('chat_dm_', '').split('_');
      const otherId = parts.find(id => id !== state.currentUser.id);
      if (isTutor) {
        const student = mockDb.users.find(u => u.id === otherId);
        dispName = student ? student.name : "Student";
        avatar = student ? student.avatar_url || student.avatarUrl || "" : "";
      } else {
        const tutor = mockDb.tutors.find(t => t.id === otherId);
        dispName = tutor ? tutor.name : "Tutor";
        avatar = tutor ? tutor.avatar || "" : "";
      }
    } else if (c.id.startsWith('chat_session_')) {
      const sessionId = c.id.replace('chat_session_', '');
      const s = mockDb.bookedSessions.find(item => String(item.id) === String(sessionId));
      if (s) {
        const otherName = isTutor ? s.userName || "Student" : s.tutorName || "Tutor";
        dispName = isTutor ? `Session with ${otherName}` : `Tutor ${otherName}`;
        if (isTutor) {
          const student = mockDb.users.find(u => u.id === s.userId);
          avatar = student ? student.avatar_url || student.avatarUrl || "" : "";
        } else {
          const tutor = mockDb.tutors.find(t => t.id === s.tutorId);
          avatar = tutor ? tutor.avatar || "" : "";
        }
      }
    }

    if (!avatar) {
      avatar = c.isGroup 
        ? "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=150&auto=format&fit=crop&q=80" 
        : "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80";
    }

    const card = document.createElement("div");
    card.className = "chat-item";
    card.onclick = () => openChatRoom(c.id);
    card.innerHTML = `
      <div class="chat-avatar-wrap">
        <img src="${avatar}" class="chat-avatar" alt="Avatar">
        <div class="chat-active-badge"></div>
      </div>
      <div class="chat-item-info">
        <h4>${dispName}</h4>
        <p>${lastMsg.senderName ? lastMsg.senderName + ': ' : ''}${lastMsg.text}</p>
      </div>
      <div class="chat-item-meta">
        <div>${lastMsg.time}</div>
      </div>
    `;
    container.appendChild(card);
  });
}

async function openChatRoom(chatId) {
  if (!isAuthorizedChatRoom(chatId)) {
    triggerNotification("Access denied to this chat room.", "error");
    return;
  }

  if (supabase) {
    try {
      const { data: messages, error } = await supabase
        .from('chat_messages')
        .select('*')
        .eq('room_id', chatId)
        .order('created_at', { ascending: true });

      if (!error && messages) {
        let room = mockDb.chatHubs.find(c => c.id === chatId);
        if (!room) {
          room = createChatRoomPlaceholder(chatId);
          mockDb.chatHubs.push(room);
        }
        room.messages = messages.map(m => ({
          id: m.id,
          senderName: m.sender_name,
          text: m.text,
          time: new Date(m.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          createdAt: m.created_at,
          isBot: m.is_bot
        }));
      }
    } catch (e) {
      console.warn("Could not fetch messages from Supabase, using local cache:", e);
    }
  }

  let chat = mockDb.chatHubs.find(c => c.id === chatId);
  if (!chat) {
    chat = createChatRoomPlaceholder(chatId);
    mockDb.chatHubs.push(chat);
  }

  state.activeChatRoom = chat;
  
  // Resolve dynamic display name for direct chat or session chat
  let dispName = chat.name;
  if (chat.id.startsWith('chat_dm_')) {
    const parts = chat.id.replace('chat_dm_', '').split('_');
    const otherId = parts.find(id => id !== state.currentUser.id);
    const isTutor = state.currentUser.role === 'tutor';
    if (isTutor) {
      const student = mockDb.users.find(u => u.id === otherId);
      dispName = student ? student.name : "Student";
    } else {
      const tutor = mockDb.tutors.find(t => t.id === otherId);
      dispName = tutor ? tutor.name : "Tutor";
    }
  } else if (chat.id.startsWith('chat_session_')) {
    const sessionId = chat.id.replace('chat_session_', '');
    const s = mockDb.bookedSessions.find(item => String(item.id) === String(sessionId));
    if (s) {
      const isTutor = state.currentUser.role === 'tutor';
      const otherName = isTutor ? s.userName || "Student" : s.tutorName || "Tutor";
      dispName = isTutor ? `Session with ${otherName}` : `Tutor ${otherName}`;
    }
  }

  document.getElementById("chat-room-name").textContent = dispName;

  const activeCount = chat.isGroup ? `${chat.members ? chat.members.length : 0} Members` : "1-on-1 Session";
  document.getElementById("chat-room-sub").textContent = activeCount;

  renderChatRoomMessages();
  routeTo("screen-chat-room");
}

function exitChatRoom() {
  state.activeChatRoom = null;
  routeTo("screen-chat", true);
}

function renderChatRoomMessages() {
  const container = document.getElementById("chat-room-messages-container");
  container.innerHTML = "";

  const chat = state.activeChatRoom;
  if (!chat) return;

  chat.messages.forEach(msg => {
    const isMe = msg.senderName === state.currentUser.name;
    const msgEl = document.createElement("div");
    msgEl.className = `msg ${isMe ? 'msg-sent' : 'msg-received'}`;
    
    let attachmentHtml = "";
    if (msg.attachment) {
      attachmentHtml = `
        <div class="msg-attachment">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
          <span style="font-weight:600;">${msg.attachment.name}</span>
        </div>
      `;
    }

    msgEl.innerHTML = `
      ${!isMe ? `<span class="msg-sender">${msg.senderName}</span>` : ""}
      <div class="msg-text">${msg.text}</div>
      ${attachmentHtml}
      <span class="msg-time">${msg.time}</span>
    `;
    container.appendChild(msgEl);
  });

  container.scrollTop = container.scrollHeight;
}

async function sendChatMessage() {
  const input = document.getElementById("chat-input-message");
  const text = input.value.trim();
  if (!text) return;

  const chat = state.activeChatRoom;
  if (!chat) return;

  const now = new Date();
  const timeStr = `${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`;

  const newMsg = {
    id: `temp_${Date.now()}`,
    senderName: state.currentUser.name,
    text: text,
    time: timeStr,
    isBot: false
  };

  chat.messages = chat.messages || [];
  chat.messages.push(newMsg);
  input.value = "";
  renderChatRoomMessages();

  if (supabase) {
    try {
      await supabase.from('chat_messages').insert({
        room_id: chat.id,
        sender_name: state.currentUser.name,
        sender_id: state.currentUser.id,
        text: text,
        is_bot: false
      });
    } catch (e) {
      console.warn("Failed to insert message into Supabase:", e);
    }
  }
}

// REAL GOOGLE GEMINI BACKEND INTERACTION (ESM PROMPT STREAM)
function triggerFileUpload() {
  document.getElementById("chat-file-input").click();
}

function handleFileUpload(event) {
  const file = event.target.files[0];
  if (!file) return;

  const indicator = document.getElementById("chat-upload-indicator");
  const filename = document.getElementById("chat-upload-filename");
  const percentText = document.getElementById("chat-upload-percent");
  const fill = document.getElementById("chat-upload-bar-fill");

  filename.textContent = file.name;
  indicator.style.display = "block";
  
  let pct = 0;
  const interval = setInterval(() => {
    pct += 10;
    percentText.textContent = `${pct}%`;
    fill.style.width = `${pct}%`;

    if (pct >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        indicator.style.display = "none";
        
        const chat = state.activeChatRoom;
        if (chat) {
          const now = new Date();
          let m = now.getMinutes();
          m = m < 10 ? "0" + m : m;

          chat.messages.push({
            senderName: state.currentUser.name,
            text: `Shared a study resource: ${file.name}`,
            attachment: { name: file.name, size: file.size },
            time: `${now.getHours()}:${m}`,
            isBot: false
          });
          renderChatRoomMessages();
        }
      }, 300);
    }
  }, 150);
}

// Video Study Room WebRTC simulations
let videoTimerVal = 0;
let videoTimerInterval = null;
let localStream = null;

async function startVideoCall() {
  // Always close any active sheets/drawers to prevent z-index blocker issues
  closeAllDrawers();

  const overlay = document.getElementById("video-session-overlay");
  overlay.classList.add("active");

  const callTitle = document.getElementById("video-session-title");
  callTitle.textContent = state.activeChatRoom ? `${state.activeChatRoom.name} Session Call` : "Active Peer Call";

  const remoteName = document.getElementById("video-remote-name");
  const remoteFeed = document.getElementById("video-remote-feed");
  if (state.activeChatRoom && !state.activeChatRoom.isGroup) {
    remoteName.textContent = state.activeChatRoom.name;
    remoteFeed.src = state.activeChatRoom.avatar;
  } else {
    remoteName.textContent = "Elena Rostova";
    remoteFeed.src = "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&auto=format&fit=crop&q=80";
  }

  // Clear any existing timer interval and stream to prevent lag and CPU spikes (leaks)
  if (videoTimerInterval) {
    clearInterval(videoTimerInterval);
    videoTimerInterval = null;
  }
  if (localStream) {
    localStream.getTracks().forEach(track => track.stop());
    localStream = null;
  }

  // Reset controls
  const micBtn = document.getElementById("btn-video-mic");
  const camBtn = document.getElementById("btn-video-cam");
  if (micBtn) micBtn.style.background = "";
  if (camBtn) camBtn.style.background = "";

  videoTimerVal = 0;
  const clockEl = document.getElementById("video-session-timer");
  clockEl.textContent = "00:00";

  videoTimerInterval = setInterval(() => {
    videoTimerVal++;
    const m = Math.floor(videoTimerVal / 60);
    const s = videoTimerVal % 60;
    const dispM = m < 10 ? "0" + m : m;
    const dispS = s < 10 ? "0" + s : s;
    clockEl.textContent = `${dispM}:${dispS}`;
  }, 1000);

  // Initialize camera and microphone stream
  const selfVideo = document.getElementById("video-self-feed");
  const selfAvatar = document.getElementById("video-self-avatar");
  try {
    localStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
    if (selfVideo) {
      selfVideo.srcObject = localStream;
      selfVideo.style.display = "block";
    }
    if (selfAvatar) {
      selfAvatar.style.display = "none";
    }
  } catch (err) {
    console.warn("Failed to get local camera stream:", err);
    triggerNotification("Camera access denied or unavailable. Using avatar.", "warning");
    if (selfVideo) {
      selfVideo.srcObject = null;
      selfVideo.style.display = "none";
    }
    if (selfAvatar) {
      selfAvatar.style.display = "flex";
      selfAvatar.style.background = "var(--primary)";
      selfAvatar.textContent = "ME";
    }
  }
}

function toggleVideoMic() {
  const btn = document.getElementById("btn-video-mic");
  btn.style.background = btn.style.background ? "" : "var(--status-danger)";
  const isMuted = btn.style.background !== "";

  if (localStream) {
    localStream.getAudioTracks().forEach(track => {
      track.enabled = !isMuted;
    });
  }

  triggerNotification(isMuted ? "Microphone Muted" : "Microphone Active", "info");
}

function toggleVideoCam() {
  const btn = document.getElementById("btn-video-cam");
  btn.style.background = btn.style.background ? "" : "var(--status-danger)";
  const isPaused = btn.style.background !== "";

  const selfAvatar = document.getElementById("video-self-avatar");
  const selfVideo = document.getElementById("video-self-feed");

  if (localStream) {
    localStream.getVideoTracks().forEach(track => {
      track.enabled = !isPaused;
    });
  }

  if (isPaused) {
    if (selfVideo) selfVideo.style.display = "none";
    if (selfAvatar) {
      selfAvatar.style.display = "flex";
      selfAvatar.style.background = "#475569";
      selfAvatar.textContent = "OFF";
    }
  } else {
    // Only show video if we have a valid video track running
    if (localStream && localStream.getVideoTracks().some(t => t.readyState === "live")) {
      if (selfVideo) selfVideo.style.display = "block";
      if (selfAvatar) selfAvatar.style.display = "none";
    } else {
      if (selfVideo) selfVideo.style.display = "none";
      if (selfAvatar) {
        selfAvatar.style.display = "flex";
        selfAvatar.style.background = "var(--primary)";
        selfAvatar.textContent = "ME";
      }
    }
  }

  triggerNotification(isPaused ? "Camera Feed Paused" : "Camera Feed Active", "info");
}

function triggerMockScreenShare() {
  triggerNotification("Simulating screen sharing... Sharing desktop browser canvas.", "success");
}

function endVideoCall() {
  if (videoTimerInterval) {
    clearInterval(videoTimerInterval);
    videoTimerInterval = null;
  }

  // Robust cleanup of camera/microphone tracks to prevent freezing or resources lockups
  if (localStream) {
    localStream.getTracks().forEach(track => {
      track.stop();
    });
    localStream = null;
  }

  const selfVideo = document.getElementById("video-self-feed");
  const selfAvatar = document.getElementById("video-self-avatar");
  if (selfVideo) {
    selfVideo.srcObject = null;
    selfVideo.style.display = "none";
  }
  if (selfAvatar) {
    selfAvatar.style.display = "flex";
    selfAvatar.style.background = "var(--primary)";
    selfAvatar.textContent = "ME";
  }

  // Reset controls
  const micBtn = document.getElementById("btn-video-mic");
  const camBtn = document.getElementById("btn-video-cam");
  if (micBtn) micBtn.style.background = "";
  if (camBtn) camBtn.style.background = "";

  document.getElementById("video-session-overlay").classList.remove("active");
  triggerNotification("Peer study session call concluded.", "info");
}

// ==========================================
// 10. PROFILE & SYSTEM SETTINGS
// ==========================================

function renderProfilePage() {
  if (!state.currentUser) return;

  const isTutor = state.currentUser.role === 'tutor';
  
  const studentView = document.getElementById("student-profile-view");
  const tutorView = document.getElementById("tutor-profile-view");
  if (studentView) studentView.style.display = isTutor ? "none" : "block";
  if (tutorView) tutorView.style.display = isTutor ? "block" : "none";

  if (isTutor) {
    renderTutorProfile();
  } else {
    renderStudentProfile();
  }
}

function renderStudentProfile() {
  document.getElementById("profile-name").textContent = state.currentUser.name;
  document.getElementById("profile-role-university").textContent = `${state.currentUser.role.toUpperCase()} • ${state.currentUser.university}`;
  
  const roleBadge = document.getElementById("profile-badge-role");
  roleBadge.textContent = state.currentUser.role.toUpperCase();
  roleBadge.className = `badge ${state.currentUser.role === 'student' ? 'badge-primary' : 'badge-success'}`;

  const groupsCount = (state.currentUser.groupsJoined || []).length;
  const sessionsCount = mockDb.bookedSessions.filter(s => s.userId === state.currentUser.id).length;
  const xpCount = ((Number(state.currentUser.xp) || 0) + (sessionsCount * 15));

  document.getElementById("profile-stat-groups").textContent = groupsCount;
  document.getElementById("profile-stat-sessions").textContent = sessionsCount;
  document.getElementById("profile-stat-points").textContent = xpCount;

  const skillContainer = document.getElementById("profile-skills-container");
  skillContainer.innerHTML = "";
  const skillsList = state.currentUser.skills || ["General Studying"];
  skillsList.forEach(skill => {
    const el = document.createElement("span");
    el.className = "skill-pill";
    el.innerHTML = `${skill} <span style="font-weight:700; color:var(--status-danger);">×</span>`;
    el.onclick = () => removeProfileSkill(skill);
    skillContainer.appendChild(el);
  });

  // Handle profile photo displaying/placeholder states
  const profileImg = document.getElementById("profile-img");
  const editBadge = document.getElementById("profile-img-edit-badge");
  const placeholder = document.getElementById("profile-img-placeholder");

  if (profileImg && placeholder && editBadge) {
    const avatarUrl = state.currentUser.avatar_url || state.currentUser.avatarUrl;
    if (avatarUrl) {
      profileImg.src = avatarUrl;
      profileImg.style.display = "block";
      editBadge.style.display = "flex";
      placeholder.style.display = "none";
    } else {
      profileImg.src = "";
      profileImg.style.display = "none";
      editBadge.style.display = "none";
      placeholder.style.display = "flex";
    }
  }
}

async function renderTutorProfile() {
  if (!state.currentUser) return;

  let tutor = mockDb.tutors.find(t => t.id === state.currentUser.id);
  if (!tutor) {
    // If not found, let's create a new tutor row with default values
    tutor = {
      id: state.currentUser.id,
      name: state.currentUser.name,
      university: state.currentUser.university,
      subjects: ["General Academic Coaching"],
      rating: 5.0,
      reviews: 0,
      avatar: state.currentUser.avatar_url || state.currentUser.avatarUrl || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80",
      bio: "Newly registered peer tutor. Enthusiastic to guide and collaborate!",
      availability: ["10:00 AM", "02:00 PM"]
    };
    mockDb.tutors.push(tutor);
    if (supabase) {
      try {
        await supabase.from('tutors').insert(tutor);
      } catch (err) {
        console.warn("Failed to create default tutor record in Supabase:", err);
      }
    }
  }

  // Set Profile fields
  const avatarUrl = tutor.avatar || state.currentUser.avatar_url || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80";
  
  const tutorImg = document.getElementById("tutor-profile-img");
  const placeholder = document.getElementById("tutor-profile-img-placeholder");
  const editBadge = document.getElementById("tutor-profile-img-edit-badge");

  if (tutorImg && placeholder && editBadge) {
    tutorImg.src = avatarUrl;
    tutorImg.style.display = "block";
    editBadge.style.display = "flex";
    placeholder.style.display = "none";
  }

  document.getElementById("tutor-profile-name").textContent = tutor.name;
  document.getElementById("tutor-profile-university").textContent = tutor.university;
  document.getElementById("tutor-profile-bio-display").textContent = tutor.bio || "";
  
  const statusSelect = document.getElementById("tutor-edit-status");
  const statusDisplay = document.getElementById("tutor-profile-status-display");
  const isOnline = statusSelect ? statusSelect.value === "Online" : true;
  statusDisplay.innerHTML = isOnline 
    ? `<span style="color:var(--success);">● Available Online</span>` 
    : `<span style="color:var(--text-muted);">● Offline / Busy</span>`;

  // Calculate statistics from bookedSessions and tutors table
  const tutorBookingList = mockDb.bookedSessions.filter(s => s.tutorId === state.currentUser.id);
  const totalSessions = tutorBookingList.length;
  const totalStudents = new Set(tutorBookingList.filter(s => s.userId && s.userId.trim() !== "").map(s => s.userId)).size;
  const uniqueSubjectsCount = new Set(tutorBookingList.flatMap(s => s.subjects || [])).size;
  const avgRating = tutor.rating || 5.0;
  const totalReviews = tutor.reviews || 0;

  document.getElementById("tutor-stat-courses").textContent = uniqueSubjectsCount;
  document.getElementById("tutor-stat-students").textContent = totalStudents;
  document.getElementById("tutor-stat-sessions").textContent = totalSessions;
  document.getElementById("tutor-stat-rating").textContent = Number(avgRating).toFixed(1);
  document.getElementById("tutor-stat-reviews").textContent = totalReviews;

  // Analytics
  document.getElementById("tutor-analytics-hours").textContent = `${totalSessions * 1} hrs`;
  
  // Most Popular Course
  const subjectCounts = {};
  tutorBookingList.forEach(s => {
    (s.subjects || []).forEach(sub => {
      subjectCounts[sub] = (subjectCounts[sub] || 0) + 1;
    });
  });
  let mostPopular = "None";
  let maxCount = 0;
  for (const [sub, count] of Object.entries(subjectCounts)) {
    if (count > maxCount) {
      maxCount = count;
      mostPopular = sub;
    }
  }
  document.getElementById("tutor-analytics-popular").textContent = mostPopular;

  // Render course list
  const coursesContainer = document.getElementById("tutor-courses-list");
  coursesContainer.innerHTML = "";
  if (tutorBookingList.length === 0) {
    coursesContainer.innerHTML = `<p style="font-size:12px; color:var(--text-muted); text-align:center; padding:10px 0;">No active sessions or courses scheduled.</p>`;
  } else {
    // Group sessions by subject to show courses
    const coursesMap = {};
    tutorBookingList.forEach(s => {
      const sub = s.subjects[0] || "General";
      if (!coursesMap[sub]) {
        coursesMap[sub] = { name: sub, enrolled: 0, sessions: 0 };
      }
      coursesMap[sub].sessions++;
      if (s.userId) coursesMap[sub].enrolled++;
    });

    Object.values(coursesMap).forEach(c => {
      const card = document.createElement("div");
      card.className = "card";
      card.style.padding = "14px";
      card.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <h4 style="margin:0; font-size:14px;">${c.name}</h4>
          <span class="badge badge-primary">${c.enrolled} Enrolled</span>
        </div>
        <p style="font-size:12px; color:var(--text-muted); margin:4px 0 0 0;">${c.sessions} sessions scheduled</p>
      `;
      coursesContainer.appendChild(card);
    });
  }

  // Render Expertise pills
  const skillContainer = document.getElementById("tutor-skills-container");
  skillContainer.innerHTML = "";
  const skillsList = tutor.subjects || [];
  skillsList.forEach(skill => {
    const el = document.createElement("span");
    el.className = "skill-pill";
    el.innerHTML = `${skill} <span style="font-weight:700; color:var(--status-danger);">×</span>`;
    el.onclick = () => removeTutorSkill(skill);
    skillContainer.appendChild(el);
  });

  // Populate edit fields if form not focused
  const bioInput = document.getElementById("tutor-edit-bio");
  const availInput = document.getElementById("tutor-edit-availability");
  if (document.activeElement !== bioInput) {
    bioInput.value = tutor.bio || "";
  }
  if (document.activeElement !== availInput) {
    availInput.value = (tutor.availability || []).join(", ");
  }

  // Render Student Activity (Recent registrations and messages)
  const activityContainer = document.getElementById("tutor-student-activity-list");
  activityContainer.innerHTML = "";
  
  const recentBookings = tutorBookingList
    .filter(s => s.userId)
    .slice(-3)
    .reverse();

  if (recentBookings.length === 0) {
    activityContainer.innerHTML = `<p style="font-size:12px; color:var(--text-muted); text-align:center; padding:10px 0;">No recent student activity.</p>`;
  } else {
    recentBookings.forEach(b => {
      const el = document.createElement("div");
      el.className = "card";
      el.style.padding = "12px";
      el.innerHTML = `
        <span style="font-size:11px; color:var(--text-muted);">Session Registration</span>
        <h5 style="margin:4px 0 2px 0; font-size:13px;">${b.userName} registered for ${b.subjects[0]}</h5>
        <p style="font-size:11px; color:var(--text-muted); margin:0;">May ${b.day} @ ${b.time}</p>
      `;
      activityContainer.appendChild(el);
    });
  }

  // Render Reviews & Ratings list
  const reviewsContainer = document.getElementById("tutor-reviews-list");
  reviewsContainer.innerHTML = "";
  
  if (tutorBookingList.filter(s => s.userId).length === 0) {
    reviewsContainer.innerHTML = `<p style="font-size:12px; color:var(--text-muted); text-align:center; padding:10px 0;">No reviews received yet.</p>`;
  } else {
    const studentsWithBookings = tutorBookingList.filter(s => s.userId);
    studentsWithBookings.forEach((b, index) => {
      const feedbackTexts = [
        "Excellent explanation, very patient!",
        "Helped me prepare for my midterm and understand graphs.",
        "Really clean examples. Highly recommended tutor!",
        "Great session, solved all my recursive coding challenges."
      ];
      const feedback = feedbackTexts[index % feedbackTexts.length];
      const el = document.createElement("div");
      el.className = "card";
      el.style.padding = "12px";
      el.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
          <strong style="font-size:12px;">${b.userName}</strong>
          <span style="color:#f59e0b; font-size:12px;">★★★★★ 5.0</span>
        </div>
        <p style="font-size:12px; margin:0; color:var(--text-muted); font-style:italic;">"${feedback}"</p>
      `;
      reviewsContainer.appendChild(el);
    });
  }
}

async function handleSaveTutorProfile(event) {
  if (event) event.preventDefault();
  if (!state.currentUser) return;

  const bio = document.getElementById("tutor-edit-bio").value.trim();
  const availabilityText = document.getElementById("tutor-edit-availability").value.trim();
  const availability = availabilityText ? availabilityText.split(',').map(s => s.trim()).filter(Boolean) : [];
  const status = document.getElementById("tutor-edit-status").value;

  const tutorIndex = mockDb.tutors.findIndex(t => t.id === state.currentUser.id);
  if (tutorIndex !== -1) {
    mockDb.tutors[tutorIndex].bio = bio;
    mockDb.tutors[tutorIndex].availability = availability;
  }

  if (supabase) {
    try {
      await supabase
        .from('tutors')
        .update({
          bio: bio,
          availability: availability
        })
        .eq('id', state.currentUser.id);
      
      triggerNotification("Tutor profile updated successfully in Supabase!", "success");
    } catch (e) {
      console.warn("Failed to save profile changes to Supabase:", e);
      triggerNotification("Profile changes saved locally.", "warning");
    }
  } else {
    triggerNotification("Profile changes saved locally (offline).", "success");
  }

  renderTutorProfile();
}

async function addTutorSkill() {
  const input = document.getElementById("new-tutor-skill-input");
  const newSkill = input.value.trim();
  if (!newSkill) return;

  const tutor = mockDb.tutors.find(t => t.id === state.currentUser.id);
  if (tutor) {
    if (!tutor.subjects) tutor.subjects = [];
    if (!tutor.subjects.includes(newSkill)) {
      tutor.subjects.push(newSkill);
      input.value = "";

      if (supabase) {
        try {
          await supabase
            .from('tutors')
            .update({ subjects: tutor.subjects })
            .eq('id', state.currentUser.id);
        } catch (e) {
          console.warn("Failed to add expertise to Supabase:", e);
        }
      }
      renderTutorProfile();
      triggerNotification(`Added expertise: ${newSkill}`, "success");
    } else {
      triggerNotification("Expertise already added.", "warning");
    }
  }
}

async function removeTutorSkill(skill) {
  const tutor = mockDb.tutors.find(t => t.id === state.currentUser.id);
  if (tutor && tutor.subjects) {
    tutor.subjects = tutor.subjects.filter(s => s !== skill);
    if (supabase) {
      try {
        await supabase
          .from('tutors')
          .update({ subjects: tutor.subjects })
          .eq('id', state.currentUser.id);
      } catch (e) {
        console.warn("Failed to remove expertise from Supabase:", e);
      }
    }
    renderTutorProfile();
    triggerNotification(`Removed expertise: ${skill}`, "info");
  }
}

function openViewStudentsModal() {
  if (!state.currentUser) return;
  const container = document.getElementById("enrolled-students-container");
  container.innerHTML = "";

  const tutorBookingList = mockDb.bookedSessions.filter(s => s.tutorId === state.currentUser.id && s.userId);
  
  if (tutorBookingList.length === 0) {
    container.innerHTML = `<p style="font-size:12px; color:var(--text-muted); text-align:center; padding:20px 0;">No students enrolled in your sessions yet.</p>`;
  } else {
    // Get unique students
    const uniqueStudents = {};
    tutorBookingList.forEach(s => {
      if (!uniqueStudents[s.userId]) {
        uniqueStudents[s.userId] = { name: s.userName, sessions: [] };
      }
      uniqueStudents[s.userId].sessions.push(s);
    });

    Object.entries(uniqueStudents).forEach(([studentId, data]) => {
      const studentProfile = mockDb.users.find(u => u.id === studentId);
      const avatar = studentProfile?.avatar_url || studentProfile?.avatarUrl || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80";
      const card = document.createElement("div");
      card.className = "card";
      card.style.padding = "12px";
      card.style.display = "flex";
      card.style.alignItems = "center";
      card.style.justifyContent = "space-between";
      card.innerHTML = `
        <div style="display:flex; align-items:center; gap:10px;">
          <img src="${avatar}" style="width:36px; height:36px; border-radius:50%; object-fit:cover;" alt="Student Avatar">
          <div>
            <h5 style="margin:0; font-size:13px;">${data.name}</h5>
            <p style="font-size:11px; color:var(--text-muted); margin:2px 0 0 0;">${data.sessions.length} sessions booked</p>
          </div>
        </div>
        <button class="btn btn-outline" onclick="openDirectMessage('${studentId}', '${data.name}', '${avatar}')" style="padding:6px 10px; font-size:11px; border-radius:var(--radius-sm);">Message</button>
      `;
      container.appendChild(card);
    });
  }

  // Open the drawer
  document.getElementById("drawer-overlay").classList.add("active");
  document.getElementById("drawer-view-students").classList.add("active");
}

function triggerProfilePhotoUpload() {
  const fileInput = document.getElementById("profile-file-input");
  if (fileInput) fileInput.click();
}

async function handleProfilePhotoUpload(event) {
  const file = event.target.files[0];
  if (!file) return;

  triggerNotification("Uploading profile photo...", "info");

  let uploadUrl = null;

  if (supabase) {
    try {
      const fileExt = file.name.split('.').pop();
      const filePath = `avatars/${state.currentUser.id}.${fileExt}`;
      
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(filePath, file, { upsert: true });

      if (!uploadError) {
        const { data: { publicUrl } } = supabase.storage
          .from('avatars')
          .getPublicUrl(filePath);
        uploadUrl = publicUrl;
      } else {
        console.warn("Supabase Storage bucket upload failed, using fallback:", uploadError.message);
      }
    } catch (err) {
      console.warn("Storage upload error:", err);
    }

    if (!uploadUrl) {
      try {
        uploadUrl = await convertFileToBase64(file);
      } catch (base64Err) {
        triggerNotification("Failed to read image file.", "error");
        return;
      }
    }

    try {
      const { error: dbError } = await supabase
        .from('profiles')
        .update({ avatar_url: uploadUrl })
        .eq('id', state.currentUser.id);

      if (dbError) throw dbError;

      state.currentUser.avatar_url = uploadUrl;

      if (state.currentUser.role === 'tutor') {
        const tutorIndex = mockDb.tutors.findIndex(t => t.id === state.currentUser.id);
        if (tutorIndex !== -1) {
          mockDb.tutors[tutorIndex].avatar = uploadUrl;
        }
        await supabase
          .from('tutors')
          .update({ avatar: uploadUrl })
          .eq('id', state.currentUser.id);
      }

      renderProfilePage();
      triggerNotification("Profile photo updated successfully!", "success");
    } catch (dbErr) {
      console.error("Database update failed:", dbErr);
      state.currentUser.avatar_url = uploadUrl;
      if (state.currentUser.role === 'tutor') {
        const tutorIndex = mockDb.tutors.findIndex(t => t.id === state.currentUser.id);
        if (tutorIndex !== -1) {
          mockDb.tutors[tutorIndex].avatar = uploadUrl;
        }
      }
      renderProfilePage();
      triggerNotification("Photo updated locally (Supabase update failed).", "warning");
    }
  } else {
    try {
      const base64Data = await convertFileToBase64(file);
      state.currentUser.avatar_url = base64Data;
      if (state.currentUser.role === 'tutor') {
        const tutorIndex = mockDb.tutors.findIndex(t => t.id === state.currentUser.id);
        if (tutorIndex !== -1) {
          mockDb.tutors[tutorIndex].avatar = base64Data;
        }
      }
      renderProfilePage();
      triggerNotification("Photo updated locally (offline mode).", "success");
    } catch (err) {
      triggerNotification("Failed to load local image.", "error");
    }
  }
}

function convertFileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = error => reject(error);
  });
}

function addProfileSkill() {
  const input = document.getElementById("new-skill-input");
  const skill = input.value.trim();
  if (!skill) return;

  if (!state.currentUser.skills.includes(skill)) {
    state.currentUser.skills.push(skill);
    input.value = "";
    renderProfilePage();
    triggerNotification(`Added focus skill: ${skill}`, "success");
  } else {
    triggerNotification("Skill already added to list.", "error");
  }
}

function removeProfileSkill(skill) {
  state.currentUser.skills = state.currentUser.skills.filter(s => s !== skill);
  renderProfilePage();
  triggerNotification(`Removed focus skill: ${skill}`, "info");
}

function toggleTheme() {
  const root = document.documentElement;
  const current = root.getAttribute("data-theme");
  const target = current === "light" ? "dark" : "light";
  root.setAttribute("data-theme", target);
  state.theme = target;

  const btn = document.getElementById("btn-theme-nav");
  if (target === "dark") {
    btn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
  } else {
    btn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;
  }
  triggerNotification(`Switched to ${target} mode theme.`, "success");
}

// ==========================================
// 11. ADMIN MODERATION PANEL
// ==========================================

function renderAdminPanel() {
  document.getElementById("admin-stat-users").textContent = mockDb.users.length;
  document.getElementById("admin-stat-flagged").textContent = mockDb.flaggedGroups.length;

  const tutorApps = document.getElementById("admin-tutor-applications-container");
  tutorApps.innerHTML = "";
  if (mockDb.pendingTutors.length === 0) {
    tutorApps.innerHTML = `<p style="font-size:12px; color:var(--text-muted);">No pending tutor registrations to process.</p>`;
  } else {
    mockDb.pendingTutors.forEach(t => {
      const card = document.createElement("div");
      card.className = "admin-list-item";
      card.innerHTML = `
        <div>
          <h4 style="font-size:13px;">${t.name} (${t.university})</h4>
          <p style="font-size:11px;">Cred: ${t.credential}</p>
        </div>
        <div class="admin-actions">
          <button class="btn-mini btn-mini-success" onclick="approveTutor('${t.id}')">Approve</button>
          <button class="btn-mini btn-mini-danger" onclick="rejectTutor('${t.id}')">Reject</button>
        </div>
      `;
      tutorApps.appendChild(card);
    });
  }

  const spamGroups = document.getElementById("admin-spam-groups-container");
  spamGroups.innerHTML = "";
  if (mockDb.flaggedGroups.length === 0) {
    spamGroups.innerHTML = `<p style="font-size:12px; color:var(--text-muted);">No spam study channels flagged.</p>`;
  } else {
    mockDb.flaggedGroups.forEach(g => {
      const card = document.createElement("div");
      card.className = "admin-list-item";
      card.innerHTML = `
        <div>
          <h4 style="font-size:13px;">${g.name}</h4>
          <p style="font-size:11px; color:var(--status-danger);">Flag: ${g.reason}</p>
        </div>
        <div class="admin-actions">
          <button class="btn-mini btn-mini-success" onclick="keepSpamGroup('${g.id}')">Keep</button>
          <button class="btn-mini btn-mini-danger" onclick="deleteSpamGroup('${g.id}')">Delete</button>
        </div>
      `;
      spamGroups.appendChild(card);
    });
  }

  const peersMod = document.getElementById("admin-peers-moderation-container");
  peersMod.innerHTML = "";
  mockDb.users.forEach(u => {
    if (u.role === "admin") return;
    const card = document.createElement("div");
    card.className = "admin-list-item";
    card.innerHTML = `
      <div>
        <h4 style="font-size:13px;">${u.name}</h4>
        <p style="font-size:11px;">Role: ${u.role} • ${u.email}</p>
      </div>
      <button class="btn-mini btn-mini-danger" onclick="suspendUser('${u.id}')">Suspend</button>
    `;
    peersMod.appendChild(card);
  });
}

function approveTutor(appId) {
  const applicant = mockDb.pendingTutors.find(t => t.id === appId);
  if (!applicant) return;

  const newTutor = {
    id: `tut_${Date.now()}`,
    name: applicant.name,
    university: applicant.university,
    subjects: applicant.subjects || ["Database Systems"],
    rating: 5.0,
    reviews: 0,
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80",
    bio: `Approved peer tutor. Academic credentials verified by admin panel.`,
    availability: ["10:00 AM", "02:00 PM", "04:30 PM"]
  };

  mockDb.tutors.push(newTutor);

  const usr = mockDb.users.find(u => u.email === applicant.email);
  if (usr) usr.role = "tutor";

  mockDb.pendingTutors = mockDb.pendingTutors.filter(t => t.id !== appId);
  triggerNotification(`Tutor credentials verified for David Kim!`, "success");
  
  renderAdminPanel();
}

function rejectTutor(appId) {
  mockDb.pendingTutors = mockDb.pendingTutors.filter(t => t.id !== appId);
  triggerNotification("Tutor registration application denied.", "info");
  renderAdminPanel();
}

function keepSpamGroup(flaggedId) {
  mockDb.flaggedGroups = mockDb.flaggedGroups.filter(g => g.id !== flaggedId);
  triggerNotification("Flag resolved. Study group kept active.", "success");
  renderAdminPanel();
}

function deleteSpamGroup(flaggedId) {
  mockDb.groups = mockDb.groups.filter(g => g.id !== flaggedId);
  mockDb.flaggedGroups = mockDb.flaggedGroups.filter(g => g.id !== flaggedId);
  
  mockDb.users.forEach(u => {
    u.groupsJoined = u.groupsJoined.filter(id => id !== flaggedId);
  });

  mockDb.chatHubs = mockDb.chatHubs.filter(c => c.id !== `chat_${flaggedId}`);

  triggerNotification("Flagged spam study group removed permanently.", "success");
  renderAdminPanel();
}

function suspendUser(userId) {
  const usr = mockDb.users.find(u => u.id === userId);
  if (!usr) return;

  mockDb.users = mockDb.users.filter(u => u.id !== userId);
  triggerNotification(`User suspended: ${usr.name}. Access revoked.`, "info");
  renderAdminPanel();
}

// ==========================================
// 12. GENERAL MODAL & NOTIFICATION HELPERS
// ==========================================

function closeAllDrawers() {
  document.getElementById("drawer-overlay").classList.remove("active");
  document.querySelectorAll(".bottom-drawer").forEach(el => el.classList.remove("active"));
}

function triggerNotification(text, type = "info") {
  const container = document.querySelector(".phone-chassis");
  if (!container) return;

  const toast = document.createElement("div");
  toast.style.cssText = `
    position: absolute;
    top: 54px;
    left: 16px;
    right: 16px;
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    padding: 12px 16px;
    border-radius: var(--radius-md);
    box-shadow: var(--shadow-lg);
    font-size: 12.5px;
    font-weight: 600;
    z-index: 1010;
    display: flex;
    align-items: center;
    gap: 8px;
    transform: translateY(-50px);
    opacity: 0;
    transition: var(--transition-smooth);
  `;

  let color = "var(--primary)";
  let icon = "🔔";
  if (type === "success") { color = "var(--status-success)"; icon = "✅"; }
  if (type === "error") { color = "var(--status-danger)"; icon = "⚠️"; }
  if (type === "info") { color = "var(--secondary)"; icon = "ℹ️"; }

  toast.innerHTML = `
    <span style="font-size:16px;">${icon}</span>
    <span style="color: ${color}; flex: 1;">${text}</span>
  `;

  container.appendChild(toast);

  requestAnimationFrame(() => {
    toast.style.transform = "translateY(0)";
    toast.style.opacity = "1";
  });

  setTimeout(() => {
    toast.style.transform = "translateY(-30px)";
    toast.style.opacity = "0";
    setTimeout(() => {
      toast.remove();
    }, 400);
  }, 3200);
}
