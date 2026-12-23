const SHEET_ID = "1Tllt3iP8SNJxxD8A3lMBEm2pL3C9PdhppUz9f23bPR8";
const SEND_APPS_SCRIPT_EMAIL = false;
const SEND_APPS_SCRIPT_EMAIL_FOR_V3 = true;
const SEND_USER_AUTOREPLY_EMAIL = true;

const TEAM_TO = "education@mindlyftai.com";
const TEAM_CC = [
  "sairaj.m@brainminetech.com",
  "pushkaraj.a@brainminetech.com",
  "suraj.pol@brainminetech.com",
  "gourang.d@brainminetech.in",
  "veerbhadra.l@brainminetech.in"
].join(",");

const TAB_MAP = {
  "ai-security": [
    "ai-security",
    "ai security",
    "ai_security"
  ],
  "cybersecurity-beginner-40-hour-course": [
    "cybersecurity-beginner-40-hour-course",
    "ethical-hacking",
    "ethical hacking",
    "beginner-40-hour"
  ],
  "cybersecurity-advanced-60-hour-course": [
    "cybersecurity-advanced-60-hour-course",
    "soc-analyst",
    "soc analyst",
    "advanced-60-hour"
  ],
  "cybersecurity-complete-100-hours-course": [
    "cybersecurity-complete-100-hours-course",
    "fullstack-cyber",
    "full-stack-cyber",
    "complete-100-hours"
  ],
  "cybersecurity-complete-100-hours-course-v2": [
    "cybersecurity-complete-100-hours-course",
    "fullstack-cyber",
    "full-stack-cyber",
    "complete-100-hours"
  ],
  "cybersecurity-complete-100-hours-course-v3": [
    "cybersecurity-complete-100-hours-course",
    "fullstack-cyber",
    "full-stack-cyber",
    "complete-100-hours"
  ]
};

const HEADERS = [
  "Ref ID",
  "Submitted At (IST)",
  "Page Slug",
  "Course Name",
  "Full Name",
  "Phone",
  "Email",
  "Profile / Background",
  "CTA Intent",
  "Page URL",
  "Landing Page",
  "Referrer",
  "UTM Source",
  "UTM Medium",
  "UTM Campaign",
  "UTM Term",
  "UTM Content",
  "UTM ID",
  "GCLID",
  "FBCLID"
];

function ensureHeaders(sheet) {
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function findOrCreateTab(ss, slug) {
  const sheets = ss.getSheets();
  const list = TAB_MAP[slug] || [slug];
  for (let i = 0; i < list.length; i++) {
    const target = list[i].toLowerCase().trim();
    for (let j = 0; j < sheets.length; j++) {
      const name = sheets[j].getName();
      if (name.toLowerCase().trim() === target) {
        return ensureHeaders(sheets[j]);
      }
    }
  }
  return ensureHeaders(ss.insertSheet(list[0] || slug));
}

function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildTeamEmailHtml(d, row, istTime, slug) {
  const name = escapeHtml(d.name || "Lead");
  const phone = escapeHtml(String(d.phone_full || d.phone || "").trim());
  const email = escapeHtml(String(d.email || "").trim());
  const profile = escapeHtml(d.profile || d.background || "Not specified");
  const intent = escapeHtml(d.intent || d.source || "Enquiry");
  const courseName = escapeHtml(d.course_name || "Cybersecurity 100-Hours Course");
  const refId = escapeHtml(d.refId || "—");

  const detailRows = HEADERS.map(function (header, idx) {
    const rawVal = String(row[idx] || "").replace(/^'/, "").trim();
    if (!rawVal) return "";
    return (
      '<tr>' +
        '<td style="padding:10px 14px;border-bottom:1px solid #e4e6f2;color:#666a88;font-size:13px;font-weight:600;width:36%;vertical-align:top;">' +
          escapeHtml(header) +
        '</td>' +
        '<td style="padding:10px 14px;border-bottom:1px solid #e4e6f2;color:#0f1026;font-size:13px;word-break:break-word;">' +
          escapeHtml(rawVal) +
        '</td>' +
      '</tr>'
    );
  }).join("");

  return (
    '<!DOCTYPE html>' +
    '<html><body style="margin:0;padding:0;background-color:#f6f6fc;font-family:Inter,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;color:#0f1026;">' +
      '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f6f6fc;padding:28px 14px;">' +
        '<tr><td align="center">' +
          '<table role="presentation" width="640" cellspacing="0" cellpadding="0" style="max-width:640px;width:100%;background-color:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e4e6f2;box-shadow:0 12px 34px rgba(15,16,38,0.08);">' +
            '<tr><td style="height:4px;background:linear-gradient(95deg,#7848e8 0%,#4878f8 56%,#58a8f8 100%);font-size:0;line-height:0;">&nbsp;</td></tr>' +
            '<tr>' +
              '<td style="background-color:#080714;padding:24px 28px;">' +
                '<table role="presentation" width="100%" cellspacing="0" cellpadding="0">' +
                  '<tr>' +
                    '<td>' +
                      '<div style="font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#c8b8f8;margin-bottom:6px;">MindLyft AI &times; C3iHub (IIT Kanpur)</div>' +
                      '<h1 style="margin:0;font-size:20px;line-height:1.3;color:#ffffff;font-weight:700;">New Cybersecurity Lead Received</h1>' +
                    '</td>' +
                    '<td align="right" style="vertical-align:top;">' +
                      '<span style="display:inline-block;padding:6px 12px;border-radius:999px;background-color:#1c1d42;border:1px solid rgba(152,104,248,0.45);color:#c8b8f8;font-size:12px;font-weight:700;font-family:monospace;">' +
                        refId +
                      '</span>' +
                    '</td>' +
                  '</tr>' +
                '</table>' +
              '</td>' +
            '</tr>' +
            '<tr>' +
              '<td style="padding:22px 28px 10px 28px;">' +
                '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f1edff;border:1px solid #d7cbfe;border-radius:12px;">' +
                  '<tr>' +
                    '<td style="padding:16px 18px;">' +
                      '<div style="font-size:12px;font-weight:700;color:#7848e8;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">' + intent + '</div>' +
                      '<div style="font-size:18px;font-weight:700;color:#0f1026;margin-bottom:6px;">' + name + '</div>' +
                      '<div style="font-size:14px;color:#474a66;line-height:1.6;">' +
                        '<strong>Phone:</strong> <a href="tel:' + phone.replace(/\s+/g, "") + '" style="color:#4878f8;text-decoration:none;font-weight:600;">' + phone + '</a>' +
                        (email ? ' &nbsp;&middot;&nbsp; <strong>Email:</strong> <a href="mailto:' + email + '" style="color:#4878f8;text-decoration:none;font-weight:600;">' + email + '</a>' : '') +
                        '<br/><strong>Profile:</strong> ' + profile +
                        '<br/><strong>Program:</strong> ' + courseName +
                      '</div>' +
                    '</td>' +
                  '</tr>' +
                '</table>' +
              '</td>' +
            '</tr>' +
            '<tr>' +
              '<td style="padding:14px 28px 26px 28px;">' +
                '<div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#666a88;margin-bottom:10px;">Lead &amp; Attribution Details</div>' +
                '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #e4e6f2;border-radius:10px;overflow:hidden;border-collapse:collapse;">' +
                  detailRows +
                '</table>' +
              '</td>' +
            '</tr>' +
            '<tr>' +
              '<td style="background-color:#0d0d20;padding:14px 28px;color:#969bb8;font-size:12px;text-align:center;">' +
                'Logged to Google Sheet tab <strong style="color:#c8b8f8;">' + escapeHtml(slug) + '</strong> &middot; ' + escapeHtml(istTime) + ' IST' +
              '</td>' +
            '</tr>' +
          '</table>' +
        '</td></tr>' +
      '</table>' +
    '</body></html>'
  );
}

function buildUserAutoReplyHtml(d) {
  const name = escapeHtml(d.name || "Learner");
  const refId = escapeHtml(d.refId || "ML-CYBER");
  const courseName = escapeHtml(d.course_name || "AI in Cybersecurity Professional Certification (100 Hours)");

  return (
    '<!DOCTYPE html>' +
    '<html><body style="margin:0;padding:0;background-color:#f6f6fc;font-family:Inter,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;color:#0f1026;">' +
      '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f6f6fc;padding:28px 14px;">' +
        '<tr><td align="center">' +
          '<table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background-color:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e4e6f2;box-shadow:0 12px 34px rgba(15,16,38,0.08);">' +
            '<tr><td style="height:4px;background:linear-gradient(95deg,#7848e8 0%,#4878f8 56%,#58a8f8 100%);font-size:0;line-height:0;">&nbsp;</td></tr>' +
            '<tr>' +
              '<td style="background-color:#080714;padding:26px 28px;">' +
                '<div style="font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#c8b8f8;margin-bottom:6px;">MindLyft AI &times; C3iHub (IIT Kanpur)</div>' +
                '<h1 style="margin:0;font-size:22px;line-height:1.3;color:#ffffff;font-weight:700;">Your Cybersecurity Roadmap Request Is Confirmed</h1>' +
              '</td>' +
            '</tr>' +
            '<tr>' +
              '<td style="padding:26px 28px;">' +
                '<p style="margin:0 0 14px 0;font-size:15px;line-height:1.6;color:#0f1026;">Hi <strong>' + name + '</strong>,</p>' +
                '<p style="margin:0 0 18px 0;font-size:15px;line-height:1.6;color:#474a66;">' +
                  'Thank you for your interest in the <strong>' + courseName + '</strong> in collaboration with <strong>C3iHub (IIT Kanpur)</strong>. ' +
                  'Our academic advisor will connect with you shortly to share the 100-hour syllabus PDF, upcoming Pune &amp; hybrid batch dates, and placement support details.' +
                '</p>' +
                '<div style="background-color:#f1edff;border:1px solid #d7cbfe;border-radius:12px;padding:14px 18px;margin-bottom:20px;">' +
                  '<div style="font-size:12px;color:#7848e8;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;">Reference ID</div>' +
                  '<div style="font-size:18px;font-weight:700;color:#0f1026;font-family:monospace;margin-top:2px;">' + refId + '</div>' +
                '</div>' +
                '<div style="font-size:14px;color:#474a66;line-height:1.7;margin-bottom:22px;">' +
                  '<strong style="color:#0f1026;">What makes this program job-ready:</strong><br/>' +
                  '&bull; 100 Hours of Practical Cyber Defense, VAPT &amp; AI Security<br/>' +
                  '&bull; Extended Post-Course Live Lab Access (Palo Alto NGFW, Splunk, Wazuh)<br/>' +
                  '&bull; 13+ Hiring Company Tie-Ups &amp; Dedicated Placement Assistance<br/>' +
                  '&bull; Joint Certification with C3iHub, IIT Kanpur' +
                '</div>' +
                '<table role="presentation" cellspacing="0" cellpadding="0">' +
                  '<tr>' +
                    '<td style="padding-right:10px;">' +
                      '<a href="https://wa.me/917020936368" style="display:inline-block;padding:12px 20px;border-radius:10px;background-color:#16a34a;color:#ffffff;font-size:14px;font-weight:600;text-decoration:none;">Chat on WhatsApp &rarr;</a>' +
                    '</td>' +
                    '<td>' +
                      '<a href="tel:+919975670303" style="display:inline-block;padding:12px 20px;border-radius:10px;background:linear-gradient(95deg,#7848e8 0%,#4878f8 100%);color:#ffffff;font-size:14px;font-weight:600;text-decoration:none;">Call +91 99756 70303</a>' +
                    '</td>' +
                  '</tr>' +
                '</table>' +
              '</td>' +
            '</tr>' +
            '<tr>' +
              '<td style="background-color:#0d0d20;padding:16px 28px;color:#969bb8;font-size:12px;text-align:center;">' +
                'MindLyft AI &times; C3iHub (IIT Kanpur) &middot; Pune &amp; Hybrid Live Training' +
              '</td>' +
            '</tr>' +
          '</table>' +
        '</td></tr>' +
      '</table>' +
    '</body></html>'
  );
}

function doPost(e) {
  try {
    const post = e && e.postData;
    const raw = (post && post.contents) || "{}";
    const d = JSON.parse(raw);
    const ss = SpreadsheetApp.openById(SHEET_ID);
    const slug = String(
      d.course_slug || d.sheet_tab || "cybersecurity-complete-100-hours-course"
    ).trim();
    const fmt = "dd MMM yyyy, hh:mm:ss a";
    const nowStr = Utilities.formatDate(new Date(), "Asia/Kolkata", fmt);
    const istTime = d.submittedAtIst || nowStr;
    const phoneRaw = d.phone_full || d.phone || "";
    const phoneText = "'" + String(phoneRaw).trim();

    const row = [
      d.refId || "",
      istTime,
      slug,
      d.course_name || "",
      d.name || "",
      phoneText,
      d.email || "",
      d.profile || d.background || "",
      d.intent || d.source || "",
      d.pageUrl || "",
      d.landingPage || "",
      d.referrer || "",
      d.utm_source || "",
      d.utm_medium || "",
      d.utm_campaign || "",
      d.utm_term || "",
      d.utm_content || "",
      d.utm_id || "",
      d.gclid || "",
      d.fbclid || ""
    ];

    const tabKey = String(d.sheet_tab || slug).trim();
    const targetSheet = findOrCreateTab(ss, tabKey);
    targetSheet.appendRow(row);

    const isV3Lead =
      String(d.page_variant || "").trim() === "cybersecurity-complete-100-hours-course-v3" ||
      String(d.course_slug || "").trim() === "cybersecurity-complete-100-hours-course-v3" ||
      String(d.pageUrl || "").indexOf("cybersecurity-complete-100-hours-course-v3") !== -1;
    const shouldSendAppsScriptEmail =
      SEND_APPS_SCRIPT_EMAIL || (SEND_APPS_SCRIPT_EMAIL_FOR_V3 && isV3Lead);

    if (shouldSendAppsScriptEmail) {
      const baseSubj =
        d.email_subject || "New Lead | " + (d.course_name || slug);
      const subj =
        baseSubj +
        " - " +
        (d.name || "Lead") +
        " (" +
        (d.refId || "") +
        ")";
      const plainBody = HEADERS.map(function (h, i) {
        const val = String(row[i]).replace(/^'/, "");
        return h + ": " + val;
      }).join("\n");

      const mailOptions = {
        to: TEAM_TO,
        cc: TEAM_CC,
        subject: subj,
        body: plainBody,
        htmlBody: buildTeamEmailHtml(d, row, istTime, targetSheet.getName())
      };
      if (d.email) {
        mailOptions.replyTo = String(d.email).trim();
      }
      MailApp.sendEmail(mailOptions);

      const userEmail = String(d.email || "").trim();
      if (SEND_USER_AUTOREPLY_EMAIL && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userEmail)) {
        MailApp.sendEmail({
          to: userEmail,
          subject: "Your Cybersecurity 100-Hour Roadmap & Syllabus | MindLyft AI x C3iHub (IIT Kanpur)",
          body:
            "Hi " + (d.name || "Learner") + ",\n\n" +
            "Thank you for your interest in the " + (d.course_name || "Cybersecurity 100-Hours Course") + ".\n" +
            "Reference ID: " + (d.refId || "") + "\n\n" +
            "Our academic advisor will connect with you shortly.\n" +
            "WhatsApp: https://wa.me/917020936368 | Call: +91 99756 70303",
          htmlBody: buildUserAutoReplyHtml(d)
        });
      }
    }

    const okJson = JSON.stringify({ ok: true, tab: targetSheet.getName() });
    return ContentService.createTextOutput(okJson)
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    const errJson = JSON.stringify({
      ok: false,
      error: String(err)
    });
    return ContentService.createTextOutput(errJson)
      .setMimeType(ContentService.MimeType.JSON);
  }
}
