const express = require('express');
const cors = require('cors');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const app = express();
const PORT = process.env.PORT || 4000;
const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-in-prod-2026';
const STORE_PATH = path.join(__dirname, 'data-store.json');

app.use(cors());
app.use(express.json({ limit: '2mb' }));

function createInitialStore() {
  const demoPassHash = bcrypt.hashSync('Ecole2026!', 10);
  const schoolId = '11111111-1111-4111-8111-111111111111';

  return {
    schools: [
      {
        id: schoolId,
        code: 'LBTG_HORIZON',
        name: 'Lycée Bilingue Technique & Général Horizon',
        motto: 'Discipline - Travail - Succès',
        phone: '+237 6 70 00 11 22',
        email: 'contact@lbtg-horizon.cm',
        address: 'Yaoundé, Cameroun',
        default_lang: 'FR',
        is_bilingual: true,
        active_academic_year: '2026-2027',
        is_active: true,
        settings: {
          sections_enabled: ['FR', 'EN'],
          tracks_enabled: ['GENERAL', 'TECHNICAL'],
          grading_config: { scale: 20, periods_count: 6, period_type: 'SEQUENCE', allow_claims: true },
          feature_flags: {
            attendance: true,
            grades: true,
            discipline: true,
            finance: true,
            sms_parents: true,
            pdf_docs: true,
            staff_hr: true,
          },
          pdf_config: {
            ministry_fr: 'Ministère des Enseignements Secondaires',
            ministry_en: 'Ministry of Secondary Education',
            show_qr: true,
          },
        },
      },
    ],
    users: [
      {
        id: '22222222-2222-4222-8222-222222222201',
        school_id: schoolId,
        full_name: 'M. Atangana Henri',
        identifier: 'proviseur@lbtg-horizon.cm',
        password_hash: demoPassHash,
        role: 'PROVISEUR',
        preferred_lang: 'FR',
        is_active: true,
      },
      {
        id: '22222222-2222-4222-8222-222222222202',
        school_id: schoolId,
        full_name: 'Mme Nkomo Claire',
        identifier: '+237670000002',
        password_hash: demoPassHash,
        role: 'SURVEILLANT',
        preferred_lang: 'FR',
        is_active: true,
      },
      {
        id: '22222222-2222-4222-8222-222222222203',
        school_id: schoolId,
        full_name: 'M. Fotso Paul',
        identifier: '+237670000003',
        password_hash: demoPassHash,
        role: 'TEACHER',
        preferred_lang: 'FR',
        is_active: true,
      },
      {
        id: '22222222-2222-4222-8222-222222222204',
        school_id: schoolId,
        full_name: 'Mr. Ngong Peter',
        identifier: 'bursar@lbtg-horizon.cm',
        password_hash: demoPassHash,
        role: 'BURSAR',
        preferred_lang: 'EN',
        is_active: true,
      },
    ],
    classes: [
      {
        id: '33333333-3333-4333-8333-333333333301',
        school_id: schoolId,
        code: '1RE_C',
        name_fr: 'Première C',
        name_en: 'Upper Sixth Science (FR)',
        section: 'FR',
        track: 'GENERAL',
        cycle: 'SECOND_CYCLE',
        academic_year: '2026-2027',
      },
      {
        id: '33333333-3333-4333-8333-333333333302',
        school_id: schoolId,
        code: 'TLE_F3',
        name_fr: 'Terminale F3 (Électrotechnique)',
        name_en: 'Upper Sixth Electrical Eng. (FR)',
        section: 'FR',
        track: 'TECHNICAL',
        cycle: 'SECOND_CYCLE',
        academic_year: '2026-2027',
      },
      {
        id: '33333333-3333-4333-8333-333333333303',
        school_id: schoolId,
        code: 'FORM_5_SCI',
        name_fr: 'Form 5 Science (Section EN)',
        name_en: 'Form 5 Science',
        section: 'EN',
        track: 'GENERAL',
        cycle: 'FIRST_CYCLE',
        academic_year: '2026-2027',
      },
    ],
    students: [
      {
        id: '44444444-4444-4444-8444-444444444401',
        school_id: schoolId,
        class_id: '33333333-3333-4333-8333-333333333301',
        matricule: 'MAT-2026-001',
        full_name: 'DJOMO Kevin',
        gender: 'M',
        guardian_name: 'M. Djomo Serge',
        guardian_phone: '+237677112233',
        guardian_lang: 'FR',
        is_active: true,
      },
      {
        id: '44444444-4444-4444-8444-444444444402',
        school_id: schoolId,
        class_id: '33333333-3333-4333-8333-333333333301',
        matricule: 'MAT-2026-002',
        full_name: 'MBALLA Sandrine',
        gender: 'F',
        guardian_name: 'Mme Mballa Jeanne',
        guardian_phone: '+237699445566',
        guardian_lang: 'FR',
        is_active: true,
      },
      {
        id: '44444444-4444-4444-8444-444444444403',
        school_id: schoolId,
        class_id: '33333333-3333-4333-8333-333333333302',
        matricule: 'MAT-2026-003',
        full_name: 'KAMGA Lionel',
        gender: 'M',
        guardian_name: 'M. Kamga Alain',
        guardian_phone: '+237655889900',
        guardian_lang: 'FR',
        is_active: true,
      },
      {
        id: '44444444-4444-4444-8444-444444444404',
        school_id: schoolId,
        class_id: '33333333-3333-4333-8333-333333333303',
        matricule: 'MAT-2026-004',
        full_name: 'FON Grace',
        gender: 'F',
        guardian_name: 'Mrs. Fon Mary',
        guardian_phone: '+237678223344',
        guardian_lang: 'EN',
        is_active: true,
      },
    ],
    attendance_sessions: [],
    attendance_records: [],
    incidents: [
      {
        id: '99999999-9999-4999-8999-999999999901',
        school_id: schoolId,
        student_id: '44444444-4444-4444-8444-444444444403',
        category_code: 'PUNCTUALITY',
        severity: 'MINOR',
        location_label: 'Portail principal',
        description: 'Arrivée à 08h10 sans billet de retard.',
        status: 'OPEN',
        occurred_at: new Date().toISOString(),
      },
    ],
    fee_payments: [
      {
        id: '88888888-8888-4888-8888-888888888801',
        school_id: schoolId,
        student_id: '44444444-4444-4444-8444-444444444401',
        receipt_number: 'QUIT-LBTG-2026-A10001',
        fee_category: 'TUITION',
        amount: 75000,
        payment_method: 'MOMO',
        status: 'VALIDATED',
        paid_at: new Date().toISOString(),
      },
    ],
    parent_notifications: [],
    sync_receipts: {},
  };
}

function loadStore() {
  if (!fs.existsSync(STORE_PATH)) {
    const initial = createInitialStore();
    saveStore(initial);
    return initial;
  }
  return JSON.parse(fs.readFileSync(STORE_PATH, 'utf8'));
}

function saveStore(data) {
  fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2), 'utf8');
}

let db = loadStore();

function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'Token manquant' });

  try {
    const payload = jwt.verify(token, JWT_SECRET);
    if (!payload.schoolId || !payload.userId || !payload.role) {
      return res.status(403).json({ error: 'Token incomplet' });
    }
    req.auth = { userId: payload.userId, schoolId: payload.schoolId, role: payload.role };
    return next();
  } catch {
    return res.status(401).json({ error: 'Token invalide ou expiré' });
  }
}

app.get('/health', (_req, res) => {
  res.json({ ok: true, service: 'school-mgmt-api', timestamp: new Date().toISOString() });
});

app.post('/api/auth/login', (req, res) => {
  const { schoolCode, identifier, password } = req.body || {};
  if (!schoolCode || !identifier || !password) {
    return res.status(400).json({ error: 'schoolCode, identifier et password requis' });
  }

  const school = db.schools.find(
    (s) => s.code.toUpperCase() === String(schoolCode).trim().toUpperCase() && s.is_active
  );
  if (!school) return res.status(401).json({ error: 'Établissement introuvable' });

  const user = db.users.find(
    (u) =>
      u.school_id === school.id &&
      u.identifier.toLowerCase() === String(identifier).trim().toLowerCase() &&
      u.is_active
  );
  if (!user || !bcrypt.compareSync(String(password), user.password_hash)) {
    return res.status(401).json({ error: 'Identifiants invalides' });
  }

  const token = jwt.sign(
    { userId: user.id, schoolId: school.id, role: user.role },
    JWT_SECRET,
    { expiresIn: '7d' }
  );

  return res.json({
    token,
    user: { id: user.id, fullName: user.full_name, role: user.role, preferredLang: user.preferred_lang },
    school: {
      id: school.id,
      code: school.code,
      name: school.name,
      motto: school.motto,
      defaultLang: school.default_lang,
      isBilingual: school.is_bilingual,
      activeAcademicYear: school.active_academic_year,
    },
    settings: school.settings,
  });
});

app.get('/api/school/config', requireAuth, (req, res) => {
  const school = db.schools.find((s) => s.id === req.auth.schoolId);
  if (!school) return res.status(404).json({ error: 'Établissement introuvable' });
  return res.json({ school, settings: school.settings });
});

app.patch('/api/school/settings', requireAuth, (req, res) => {
  if (!['PROVISEUR', 'ADMIN_SCHOOL'].includes(req.auth.role)) {
    return res.status(403).json({ error: 'Droits insuffisants' });
  }
  const school = db.schools.find((s) => s.id === req.auth.schoolId);
  if (!school) return res.status(404).json({ error: 'Établissement introuvable' });

  const { name, motto, defaultLang, isBilingual, activeAcademicYear, settings } = req.body || {};
  if (name) school.name = name;
  if (motto !== undefined) school.motto = motto;
  if (defaultLang) school.default_lang = defaultLang;
  if (typeof isBilingual === 'boolean') school.is_bilingual = isBilingual;
  if (activeAcademicYear) school.active_academic_year = activeAcademicYear;
  if (settings && typeof settings === 'object') {
    school.settings = { ...school.settings, ...settings };
  }
  saveStore(db);
  return res.json({ ok: true, school, settings: school.settings });
});

app.get('/api/classes', requireAuth, (req, res) => {
  const { section, track } = req.query;
  const rows = db.classes
    .filter((c) => c.school_id === req.auth.schoolId)
    .filter((c) => (!section ? true : c.section === String(section).toUpperCase()))
    .filter((c) => (!track ? true : c.track === String(track).toUpperCase()))
    .map((c) => ({
      ...c,
      student_count: db.students.filter((s) => s.school_id === req.auth.schoolId && s.class_id === c.id && s.is_active).length,
    }));
  res.json({ classes: rows });
});

app.get('/api/students', requireAuth, (req, res) => {
  const { classId, q } = req.query;
  const query = String(q || '').trim().toLowerCase();
  const rows = db.students
    .filter((s) => s.school_id === req.auth.schoolId && s.is_active)
    .filter((s) => (!classId ? true : s.class_id === classId))
    .filter((s) =>
      !query ? true : s.full_name.toLowerCase().includes(query) || s.matricule.toLowerCase().includes(query)
    )
    .map((s) => {
      const cls = db.classes.find((c) => c.id === s.class_id);
      return { ...s, class_code: cls?.code || '', class_name_fr: cls?.name_fr || '', class_name_en: cls?.name_en || '' };
    });
  res.json({ students: rows });
});

app.post('/api/finance/payments', requireAuth, (req, res) => {
  if (!['BURSAR', 'PROVISEUR', 'ADMIN_SCHOOL'].includes(req.auth.role)) {
    return res.status(403).json({ error: 'Droits insuffisants' });
  }
  const { studentId, feeCategory, amount, paymentMethod } = req.body || {};
  const student = db.students.find((s) => s.id === studentId && s.school_id === req.auth.schoolId);
  if (!student) return res.status(404).json({ error: 'Élève introuvable' });
  const numAmount = Number(amount);
  if (!numAmount || numAmount <= 0) return res.status(400).json({ error: 'Montant invalide' });

  const receiptNumber = `QUIT-${new Date().getFullYear()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  const payment = {
    id: crypto.randomUUID(),
    school_id: req.auth.schoolId,
    student_id: studentId,
    receipt_number: receiptNumber,
    fee_category: feeCategory || 'TUITION',
    amount: numAmount,
    payment_method: paymentMethod || 'CASH',
    status: 'VALIDATED',
    paid_at: new Date().toISOString(),
  };
  db.fee_payments.unshift(payment);
  saveStore(db);
  res.status(201).json({ payment, quitus: { receiptNumber } });
});

app.post('/api/communication/parent-alerts', requireAuth, (req, res) => {
  const { studentId, templateCode = 'SUMMONS', lang: reqLang, customMessage, meetingAt } = req.body || {};
  const student = db.students.find((s) => s.id === studentId && s.school_id === req.auth.schoolId);
  const school = db.schools.find((s) => s.id === req.auth.schoolId);
  if (!student || !school) return res.status(404).json({ error: 'Élève ou école introuvable' });

  const lang = ['FR', 'EN'].includes(String(reqLang || '').toUpperCase())
    ? String(reqLang).toUpperCase()
    : student.guardian_lang || 'FR';

  const messageBody =
    customMessage ||
    (lang === 'EN'
      ? `[${school.name}] Dear ${student.guardian_name || 'Parent'}, notice regarding ${student.full_name} (${student.matricule})${meetingAt ? ` on ${meetingAt}` : ''}.`
      : `[${school.name}] Cher/Chère ${student.guardian_name || 'Parent'}, message concernant ${student.full_name} (${student.matricule})${meetingAt ? ` le ${meetingAt}` : ''}.`);

  const notification = {
    id: crypto.randomUUID(),
    school_id: req.auth.schoolId,
    student_id: student.id,
    template_code: templateCode,
    lang,
    recipient_name: student.guardian_name,
    recipient_phone: student.guardian_phone,
    message_body: messageBody,
    delivery_status: 'SENT',
    provider_ref: `SIM-${Date.now()}`,
    created_at: new Date().toISOString(),
  };
  db.parent_notifications.unshift(notification);
  saveStore(db);
  res.status(201).json({ notification, delivered: true });
});

app.post('/api/sync', requireAuth, (req, res) => {
  const { operations } = req.body || {};
  if (!Array.isArray(operations)) {
    return res.status(400).json({ error: 'operations doit être un tableau' });
  }

  const results = operations.map((op) => {
    const key = `${req.auth.schoolId}:${op.operationUuid}`;
    if (!op.operationUuid || !op.entityType || !op.entityId) {
      return { operationUuid: op?.operationUuid || null, status: 'REJECTED' };
    }
    if (db.sync_receipts[key]) {
      return { operationUuid: op.operationUuid, status: 'ALREADY_APPLIED' };
    }

    if (op.entityType === 'ATTENDANCE_SESSION') {
      db.attendance_sessions.push({
        id: op.entityId,
        school_id: req.auth.schoolId,
        recorded_by: req.auth.userId,
        ...op.payload,
        synced_at: new Date().toISOString(),
      });
    } else if (op.entityType === 'INCIDENT') {
      db.incidents.unshift({
        id: op.entityId,
        school_id: req.auth.schoolId,
        reported_by: req.auth.userId,
        status: 'OPEN',
        occurred_at: new Date().toISOString(),
        ...op.payload,
      });
    }

    db.sync_receipts[key] = { entityType: op.entityType, entityId: op.entityId, syncedAt: new Date().toISOString() };
    return { operationUuid: op.operationUuid, status: 'SYNCED' };
  });

  saveStore(db);
  res.json({ syncedAt: new Date().toISOString(), results });
});

app.listen(PORT, () => {
  console.log(`API prête sur http://localhost:${PORT}`);
});
        
