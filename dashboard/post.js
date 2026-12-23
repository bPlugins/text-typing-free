import { __ } from "@wordpress/i18n";

window.bpttbCopyShortcode = function (postID) {
  // Get the input element by ID
  var copyText = document.querySelector('#bpttb-admin-shortcode-' + postID + ' input');

  // Select the text field
  copyText.select();
  copyText.setSelectionRange(0, 99999); // For mobile devices

  // Copy the text inside the text field
  var copied = document.execCommand("copy");

  // Tell the user it worked
  var tooltip = document.querySelector('#bpttb-admin-shortcode-' + postID + ' .bpttb-tooltip');
  if (copied && tooltip) {
    tooltip.textContent = __("Copied Successfully!", "text-typing");
  }
}
