import React, { useEffect, useState } from 'react';
import { Send, MessageCircle, CheckCircle2, Copy, AlertTriangle, Loader2 } from 'lucide-react';
import { BRAND, waLink, rfqMailto } from '../lib/site';
import { track } from '../lib/analytics';
import { rfqEnabled, submitRfq } from '../lib/rfq';

const STRINGS = {
  en: {
    title: 'Request a quotation',
    hintOnline: 'Fields marked * are required. We reply by email, normally within 12 hours (Mon–Sat, GMT+8).',
    hintMailto: 'Fields marked * are required. Your message opens in your own mail app — no data is stored on this site.',
    labels: {
      name: 'Full Name *',
      email: 'Business Email *',
      company: 'Company',
      country: 'Country',
      whatsapp: 'WhatsApp / Phone',
      qty: 'Estimated Quantity (pcs)',
      message: 'Message / specifications',
    },
    ph: {
      name: 'Jane Doe',
      email: 'jane@company.com',
      company: 'Company Ltd.',
      country: 'Saudi Arabia',
      whatsapp: '+966 ...',
      qty: '10,000',
      message: 'Finish (chrome / matte black / gunmetal), packaging, target price...',
    },
    submit: 'Send RFQ',
    sending: 'Sending...',
    whatsapp: 'Chat on WhatsApp',
    successTitle: 'Enquiry received',
    successDesc:
      'Your RFQ has reached our export team. We reply with a quotation and technical spec sheet within 12 hours (Mon–Sat, GMT+8).',
    mailtoSuccessTitle: 'Your RFQ is ready to send',
    mailtoSuccessDesc:
      'Your mail app should have opened with a pre-filled message. If it did not open, use one of the options below — either one reaches our export team.',
    openAgain: 'Send by email instead',
    sendWa: 'Send via WhatsApp',
    copy: 'Copy details',
    copied: 'Copied',
    failed: 'We could not submit your enquiry. Send it by email or WhatsApp instead — your message is already prepared.',
    note: 'Typical first reply within 12 hours (Mon–Sat, GMT+8).',
  },
  vi: {
    title: 'Yêu cầu báo giá',
    hintOnline: 'Các trường có dấu * là bắt buộc. Chúng tôi phản hồi qua email, thường trong 12 giờ (Thứ 2–Thứ 7, GMT+8).',
    hintMailto: 'Các trường có dấu * là bắt buộc. Nội dung sẽ mở trong ứng dụng email của bạn — trang này không lưu dữ liệu.',
    labels: {
      name: 'Họ và tên *',
      email: 'Email doanh nghiệp *',
      company: 'Công ty',
      country: 'Quốc gia',
      whatsapp: 'WhatsApp / Điện thoại',
      qty: 'Số lượng dự kiến (chiếc)',
      message: 'Nội dung / thông số kỹ thuật',
    },
    ph: {
      name: 'Nguyễn Văn A',
      email: 'a@congty.vn',
      company: 'Công ty TNHH ...',
      country: 'Việt Nam',
      whatsapp: '+84 ...',
      qty: '10.000',
      message: 'Bề mặt (mạ gương / đen mờ / gunmetal), đóng gói, giá mục tiêu...',
    },
    submit: 'Gửi yêu cầu',
    sending: 'Đang gửi...',
    whatsapp: 'Trao đổi qua WhatsApp',
    successTitle: 'Đã nhận được yêu cầu',
    successDesc:
      'Yêu cầu của bạn đã đến bộ phận xuất khẩu. Chúng tôi phản hồi báo giá và tài liệu kỹ thuật trong 12 giờ (Thứ 2–Thứ 7, GMT+8).',
    mailtoSuccessTitle: 'Yêu cầu của bạn đã sẵn sàng gửi',
    mailtoSuccessDesc:
      'Ứng dụng email của bạn sẽ mở với nội dung đã điền sẵn. Nếu không mở, hãy dùng một trong các lựa chọn dưới đây — cách nào cũng đến được đội xuất khẩu.',
    openAgain: 'Gửi bằng email thay thế',
    sendWa: 'Gửi qua WhatsApp',
    copy: 'Sao chép nội dung',
    copied: 'Đã sao chép',
    failed: 'Không thể gửi yêu cầu. Hãy gửi bằng email hoặc WhatsApp — nội dung đã được chuẩn bị sẵn.',
    note: 'Phản hồi đầu tiên thường trong 12 giờ (Thứ 2–Thứ 7, GMT+8).',
  },
  zh: {
    title: '询盘 / 报价申请',
    hintOnline: '带 * 为必填项。我们会通过邮件回复，通常在 12 小时内（周一至周六，GMT+8）。',
    hintMailto: '带 * 为必填项。内容将在你的邮件客户端中打开，本站不保存任何数据。',
    labels: {
      name: '姓名 *',
      email: '商务邮箱 *',
      company: '公司',
      country: '国家',
      whatsapp: 'WhatsApp / 电话',
      qty: '预计采购量（件）',
      message: '需求说明 / 规格',
    },
    ph: {
      name: '张先生',
      email: 'name@company.com',
      company: 'XX 贸易有限公司',
      country: '沙特阿拉伯',
      whatsapp: '+966 ...',
      qty: '10,000',
      message: '表面处理（镜面 / 哑黑 / 枪灰）、包装方式、目标价...',
    },
    submit: '提交询价',
    sending: '提交中...',
    whatsapp: 'WhatsApp 咨询',
    successTitle: '询盘已收到',
    successDesc: '您的询价已送达外贸团队，我们会在 12 小时内（周一至周六，GMT+8）回复报价与技术规格表。',
    mailtoSuccessTitle: '询盘内容已生成',
    mailtoSuccessDesc: '邮件客户端应已打开并填好内容。如果没有打开，请使用下面的方式，任一种都能到达外贸团队。',
    openAgain: '改用邮件发送',
    sendWa: '通过 WhatsApp 发送',
    copy: '复制询盘内容',
    copied: '已复制',
    failed: '提交未成功。请改用邮件或 WhatsApp 发送，内容已为您准备好。',
    note: '通常 12 小时内首次回复（周一至周六，GMT+8）。',
  },
  ru: {
    title: 'Запрос коммерческого предложения',
    hintOnline: 'Поля со * обязательны. Мы отвечаем по e-mail, как правило, в течение 12 часов (пн–сб, GMT+8).',
    hintMailto: 'Поля со * обязательны. Сообщение откроется в вашей почтовой программе — данные на сайте не сохраняются.',
    labels: {
      name: 'Имя и фамилия *',
      email: 'Рабочий e-mail *',
      company: 'Компания',
      country: 'Страна',
      whatsapp: 'WhatsApp / Телефон',
      qty: 'Планируемый объём (шт.)',
      message: 'Сообщение / спецификация',
    },
    ph: {
      name: 'Иван Иванов',
      email: 'name@company.com',
      company: 'ООО «Компания»',
      country: 'Саудовская Аравия',
      whatsapp: '+7 ...',
      qty: '10 000',
      message: 'Отделка (хром / чёрный матовый / gunmetal), упаковка, целевая цена...',
    },
    submit: 'Отправить запрос',
    sending: 'Отправка...',
    whatsapp: 'Написать в WhatsApp',
    successTitle: 'Запрос получен',
    successDesc:
      'Ваш запрос передан экспортному отделу. Мы направим предложение и техническую спецификацию в течение 12 часов (пн–сб, GMT+8).',
    mailtoSuccessTitle: 'Запрос готов к отправке',
    mailtoSuccessDesc:
      'Почтовая программа должна была открыться с готовым письмом. Если этого не произошло, используйте варианты ниже — любой из них доходит до экспортного отдела.',
    openAgain: 'Отправить по e-mail',
    sendWa: 'Отправить в WhatsApp',
    copy: 'Скопировать текст',
    copied: 'Скопировано',
    failed: 'Не удалось отправить запрос. Отправьте его по e-mail или в WhatsApp — текст уже подготовлен.',
    note: 'Первый ответ обычно в течение 12 часов (пн–сб, GMT+8).',
  },
  pt: {
    title: 'Solicitar cotação',
    hintOnline: 'Campos com * são obrigatórios. Respondemos por e-mail, normalmente em até 12 horas (seg–sáb, GMT+8).',
    hintMailto: 'Campos com * são obrigatórios. A mensagem abre no seu aplicativo de e-mail — nenhum dado é armazenado neste site.',
    labels: {
      name: 'Nome completo *',
      email: 'E-mail corporativo *',
      company: 'Empresa',
      country: 'País',
      whatsapp: 'WhatsApp / Telefone',
      qty: 'Quantidade estimada (pçs)',
      message: 'Mensagem / especificações',
    },
    ph: {
      name: 'João Silva',
      email: 'nome@empresa.com',
      company: 'Empresa Ltda.',
      country: 'Arábia Saudita',
      whatsapp: '+55 ...',
      qty: '10.000',
      message: 'Acabamento (cromado / preto fosco / gunmetal), embalagem, preço-alvo...',
    },
    submit: 'Enviar solicitação',
    sending: 'Enviando...',
    whatsapp: 'Falar no WhatsApp',
    successTitle: 'Solicitação recebida',
    successDesc:
      'Sua solicitação chegou à equipe de exportação. Respondemos com cotação e ficha técnica em até 12 horas (seg–sáb, GMT+8).',
    mailtoSuccessTitle: 'Solicitação pronta para envio',
    mailtoSuccessDesc:
      'Seu aplicativo de e-mail deve ter aberto com a mensagem preenchida. Se não abriu, use uma das opções abaixo — qualquer uma chega à equipe de exportação.',
    openAgain: 'Enviar por e-mail',
    sendWa: 'Enviar pelo WhatsApp',
    copy: 'Copiar conteúdo',
    copied: 'Copiado',
    failed: 'Não foi possível enviar. Use e-mail ou WhatsApp — a mensagem já está preparada.',
    note: 'Primeira resposta normalmente em 12 horas (seg–sáb, GMT+8).',
  },
  hi: {
    title: 'कोटेशन का अनुरोध',
    hintOnline: '* वाले फ़ील्ड आवश्यक हैं। हम ईमेल से उत्तर देते हैं, सामान्यतः 12 घंटे के भीतर (सोम–शनि, GMT+8)।',
    hintMailto: '* वाले फ़ील्ड आवश्यक हैं। संदेश आपके ईमेल ऐप में खुलेगा — इस साइट पर कोई डेटा संग्रहीत नहीं होता।',
    labels: {
      name: 'पूरा नाम *',
      email: 'व्यावसायिक ईमेल *',
      company: 'कंपनी',
      country: 'देश',
      whatsapp: 'WhatsApp / फ़ोन',
      qty: 'अनुमानित मात्रा (pcs)',
      message: 'संदेश / विनिर्देश',
    },
    ph: {
      name: 'राहुल शर्मा',
      email: 'name@company.com',
      company: 'कंपनी प्रा. लि.',
      country: 'सऊदी अरब',
      whatsapp: '+91 ...',
      qty: '10,000',
      message: 'फ़िनिश (क्रोम / मैट ब्लैक / गनमेटल), पैकेजिंग, लक्ष्य मूल्य...',
    },
    submit: 'पूछताछ भेजें',
    sending: 'भेजा जा रहा है...',
    whatsapp: 'WhatsApp पर बात करें',
    successTitle: 'पूछताछ प्राप्त हुई',
    successDesc:
      'आपकी पूछताछ निर्यात टीम तक पहुँच गई है। हम 12 घंटे के भीतर (सोम–शनि, GMT+8) कोटेशन और तकनीकी विवरण भेजेंगे।',
    mailtoSuccessTitle: 'आपकी पूछताछ भेजने के लिए तैयार है',
    mailtoSuccessDesc:
      'आपका ईमेल ऐप पहले से भरे संदेश के साथ खुल जाना चाहिए था। यदि नहीं खुला, तो नीचे दिए विकल्पों का उपयोग करें — कोई भी विकल्प निर्यात टीम तक पहुँचता है।',
    openAgain: 'ईमेल से भेजें',
    sendWa: 'WhatsApp से भेजें',
    copy: 'विवरण कॉपी करें',
    copied: 'कॉपी हो गया',
    failed: 'पूछताछ भेजी नहीं जा सकी। कृपया ईमेल या WhatsApp से भेजें — संदेश तैयार है।',
    note: 'पहला उत्तर सामान्यतः 12 घंटे में (सोम–शनि, GMT+8)।',
  },
};

const FIELD_ORDER = ['name', 'email', 'company', 'country', 'whatsapp', 'qty'];

/**
 * RFQ block.
 * When a form endpoint is configured (public/site-config.js -> rfqEndpoint) the
 * enquiry is POSTed and stored by the form service; the visitor never needs a
 * mail client. With no endpoint configured it falls back to the mailto flow.
 */
export default function RfqBlock({ model = '', intent = 'product', lang: langProp, message = '', onMessageChange }) {
  const [form, setForm] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent
  const [mode, setMode] = useState('online'); // online | mailto
  const [mailto, setMailto] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');
  const [fallbackLink, setFallbackLink] = useState('');

  const docLang =
    langProp || (typeof document !== 'undefined' ? document.documentElement.lang : 'en') || 'en';
  const s = STRINGS[docLang] || STRINGS.en;
  const online = rfqEnabled();
  const formId = intent === 'home' ? 'rfq_home' : intent === 'product' ? 'rfq_product_page' : 'rfq_blog';

  // keep the textarea in sync when the configurator pushes a composed spec list
  useEffect(() => {
    if (typeof message === 'string' && message.length) {
      setForm((f) => (f.message === message ? f : { ...f, message }));
    }
  }, [message]);

  const set = (k) => (e) => {
    const v = e.target.value;
    setForm((f) => ({ ...f, [k]: v }));
    if (k === 'message' && onMessageChange) onMessageChange(v);
  };

  const compose = () => {
    const lines = [
      docLang === 'vi' ? 'Xin chào đội ngũ Xiahua,' : 'Hello Xiahua team,',
      '',
      `I would like a quotation${model ? ` for model ${model}` : ''}.`,
      '',
      `${s.labels.name.replace(' *', '')}: ${form.name || ''}`,
      `${s.labels.company}: ${form.company || ''}`,
      `${s.labels.country}: ${form.country || ''}`,
      `${s.labels.email.replace(' *', '')}: ${form.email || ''}`,
      `${s.labels.whatsapp}: ${form.whatsapp || ''}`,
      `${s.labels.qty}: ${form.qty || ''}`,
      '',
      `${s.labels.message}:`,
      form.message || '-',
      '',
      'Please reply with unit price, MOQ, packaging options and lead time.',
      `${BRAND.siteUrl}`,
    ];
    return lines.join('\n');
  };

  const openMailto = (link) => {
    setMailto(link);
    setMode('mailto');
    setStatus('sent');
    window.location.href = link;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    if (!form.name || !form.email) return;

    const subject = `RFQ${model ? ` ${model}` : ''} — ${form.company || form.name} (${
      form.country || 'n/a'
    })`;
    const body = compose();
    const link = rfqMailto(subject, body);

    track('generate_lead', {
      form_id: formId,
      model,
      quantity: form.qty,
      country: form.country,
      language: docLang,
      method: online ? 'form_endpoint' : 'mailto_fallback',
    });

    if (!online) {
      openMailto(link);
      return;
    }

    setError('');
    setStatus('sending');

    const res = await submitRfq({
      name: form.name,
      email: form.email,
      company: form.company || '',
      country: form.country || '',
      whatsapp: form.whatsapp || '',
      quantity: form.qty || '',
      message: form.message || '',
      body,
      subject,
      model,
      intent,
      form_id: formId,
      language: docLang,
    });

    if (res.ok) {
      setStatus('sent');
      setMode('online');
      setMailto(link);
      return;
    }

    // Online submission failed: keep the enquiry recoverable instead of losing it.
    setStatus('idle');
    setFallbackLink(link);
    setError(s.failed);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(compose());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      /* clipboard may be blocked */
    }
  };

  if (status === 'sent') {
    const isOnline = mode === 'online';
    return (
      <div id="rfq" className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
        <div className="flex items-center gap-2 text-emerald-800">
          <CheckCircle2 size={20} />
          <h3 className="text-lg font-extrabold">
            {isOnline ? s.successTitle : s.mailtoSuccessTitle}
          </h3>
        </div>
        <p className="mt-2 text-sm text-emerald-900/80">
          {isOnline ? s.successDesc : s.mailtoSuccessDesc}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {!isOnline && (
            <a
              href={mailto}
              className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-bold text-white hover:bg-emerald-800"
            >
              {s.openAgain}
            </a>
          )}
          <a
            href={waLink(compose())}
            data-loc="rfq-success"
            className="rounded-lg bg-white px-4 py-2 text-sm font-bold text-emerald-800 ring-1 ring-emerald-300 hover:bg-emerald-100"
          >
            {s.sendWa}
          </a>
          <button
            type="button"
            onClick={copy}
            className="inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-sm font-bold text-slate-700 ring-1 ring-slate-300 hover:bg-slate-50"
          >
            <Copy size={14} /> {copied ? s.copied : s.copy}
          </button>
        </div>
        <p className="mt-3 text-xs text-emerald-900/60">{s.note}</p>
      </div>
    );
  }

  return (
    <form id="rfq" onSubmit={submit} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-extrabold text-slate-900">{s.title}</h3>
      <p className="mt-1 text-xs text-slate-500">{online ? s.hintOnline : s.hintMailto}</p>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {FIELD_ORDER.map((key) => (
          <label key={key} className="block">
            <span className="mb-1 block text-xs font-bold text-slate-700">{s.labels[key]}</span>
            <input
              type={key === 'email' ? 'email' : 'text'}
              required={key === 'name' || key === 'email'}
              placeholder={s.ph[key]}
              value={form[key] || ''}
              onChange={set(key)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-600"
            />
          </label>
        ))}
      </div>

      <label className="mt-3 block">
        <span className="mb-1 block text-xs font-bold text-slate-700">{s.labels.message}</span>
        <textarea
          rows={4}
          value={form.message || ''}
          onChange={set('message')}
          placeholder={s.ph.message}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-600"
        />
      </label>

      {error && (
        <div
          role="alert"
          className="mt-3 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs font-semibold text-amber-900"
        >
          <AlertTriangle size={14} className="mt-0.5 shrink-0" />
          <span>
            {error}
            {fallbackLink && (
              <a href={fallbackLink} className="ml-1 underline hover:text-amber-700">
                {s.openAgain}
              </a>
            )}
          </span>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-800 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === 'sending' ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
          {status === 'sending' ? s.sending : s.submit}
        </button>
        <a
          href={waLink()}
          data-loc="rfq-block"
          className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-700"
        >
          <MessageCircle size={16} /> {s.whatsapp}
        </a>
      </div>
    </form>
  );
}
