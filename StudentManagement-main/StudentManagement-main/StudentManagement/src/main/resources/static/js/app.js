function showMessage(selector, message, type) {
    const box = $(selector);
    const alertClass = type === "success" ? "alert-success" : "alert-danger";
    const icon = type === "success" ? "check-circle" : "exclamation-triangle";
    box.html('<div class="alert ' + alertClass + ' alert-dismissible fade show" role="alert">' +
             '<i class="fas fa-' + icon + ' me-2"></i>' + message +
             '<button type="button" class="btn-close" data-bs-dismiss="alert"></button>' +
             '</div>');
    box.show();
}

function clearMessage(selector) {
    $(selector).hide().html("");
}

function handleAjaxError(xhr, selector) {
    const fallback = "Something went wrong. Please try again.";
    const response = xhr.responseJSON;
    showMessage(selector, response && response.message ? response.message : fallback, "error");
}

function logout() {
    $.ajax({
        url: "/api/auth/logout",
        method: "POST"
    }).always(function () {
        window.location.href = "/login.html";
    });
}

function fetchCurrentUser(onSuccess) {
    $.ajax({
        url: "/api/auth/me",
        method: "GET",
        success: function (response) {
            onSuccess(response.data);
        },
        error: function () {
            window.location.href = "/login.html";
        }
    });
}

function setPageMeta(title, subtitle) {
    const titleEl = $("#pageTitle");
    const subtitleEl = $("#pageSubtitle");
    if (titleEl.length) {
        titleEl.text(title || "");
    }
    if (subtitleEl.length) {
        subtitleEl.text(subtitle || "");
    }
}
