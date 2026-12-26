// Visit counter (GoatCounter: no cookies, no personal data). Buy, install and download
// links are picked up automatically, so new pages only need this script tag.
(function () {
  var polar = {
    polar_cl_lvSIan7ZtPKTjEX9WfI0sqRisTScnMxqQJqoR1La4De: 'tableharvest-pro',
    polar_cl_Hv0Px3nQbiDf2RIvhRmQO9fqLN4WzulDL3A5q1zoxFQ: 'receivables-tracker',
    polar_cl_vAqiV9VhAflziYPpZm1h4HEn5sboLOkrtwA0H2kG3zm: 'budget-planner',
    polar_cl_NA8vFGEptdtNvB1XrCdVkdQdi1n1nRyKzk3I40XsiSu: 'debt-tracker',
    polar_cl_AXoozaVqyauVMWkfJ0ZmnPSOZkG7w7pzJoN9D1psJ6F: 'savings-tracker'
  };
  document.querySelectorAll('a[href]').forEach(function (a) {
    var url = a.href, last = url.split(/[?#]/)[0].replace(/\/$/, '').split('/').pop(), name = '';
    if (url.indexOf('//buy.polar.sh/') > -1) name = 'buy-' + (polar[last] || last);
    else if (url.indexOf('//chromewebstore.google.com/') > -1) name = 'install-tableharvest';
    else if (url.indexOf('//wordpress.org/plugins/') > -1) name = 'install-' + last;
    else if (/\.zip$/.test(last)) name = 'download-' + last.replace(/\.zip$/, '');
    if (name) a.setAttribute('data-goatcounter-click', name);
  });
  var s = document.createElement('script');
  s.src = 'https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', 'https://herobytes.goatcounter.com/count');
  document.head.appendChild(s);
})();
