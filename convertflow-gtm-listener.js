/* ConvertFlow listener by MD Niamul - mdniamul.com */
(function () {
  if (window.__mdnConvertFlowBasic) return;       // tag added twice: run once
  window.__mdnConvertFlowBasic = true;
  window.dataLayer = window.dataLayer || [];

  var pushed = {};                                 // campaign id -> already pushed on this page view

  function idOf(v) {                               // ConvertFlow may send an object or a plain id
    if (v === null || v === undefined) return '';
    if (typeof v === 'object') return String(v.id || v.cta_id || '');
    return String(v);
  }

  // cfSubmit = a ConvertFlow form, survey or quiz was submitted
  window.addEventListener('cfSubmit', function (e) {
    var d = e && e.detail;
    if (!d || typeof d !== 'object' || !d.cta) return;            // not a real ConvertFlow submit
    var cta = d.cta;
    var formId = idOf(cta);
    if (pushed[formId]) return;   // double-fire guard + multi-step form counts once
    pushed[formId] = true;

    window.dataLayer.push({
      event: 'convertflow_form_submit',
      form_id: formId,
      form_name: (typeof cta === 'object' && cta.name) ? String(cta.name) : '',
      page_path: window.location.pathname
    });
  });
})();
