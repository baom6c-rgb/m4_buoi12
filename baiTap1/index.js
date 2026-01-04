let offset = 0;
const limit = 5;

$(document).ready(function() {
  loadPosts();

  $("#load-more").click(function() {
    offset += limit;
    loadPosts();
  });

  $("#search-btn").click(function() {
    const kw = $("#keyword").val().trim();
    if (!kw) {
      offset = 0;
      $("#posts").empty();
      $("#load-more").show();
      loadPosts();
      return;
    }
    $.ajax({
      url: `http://localhost:8080/api/baiviet/search?tuKhoa=${encodeURIComponent(kw)}`,
      type: 'GET',
      success: function(data) {
        $("#posts").empty();
        if (!data || data.length === 0) {
          $("#posts").append(`<p>Không tìm thấy bài viết nào.</p>`);
          $("#load-more").hide();
          return;
        }
        renderPosts(data);
        $("#load-more").hide();
      },
      error: function() {
        alert("Lỗi khi tìm kiếm");
      }
    });
  });
});

function loadPosts() {
  $.ajax({
    url: `http://localhost:8080/api/baiviet?offset=${offset}&limit=${limit}`,
    type: 'GET',
    success: function(data) {
      if (!data || data.length === 0) {
        $("#load-more").hide();
        if (offset === 0) $("#posts").append(`<p>Chưa có bài viết nào.</p>`);
        return;
      }
      renderPosts(data);
      if (data.length < limit) {
        $("#load-more").hide();
      } else {
        $("#load-more").show();
      }
    },
    error: function() {
      alert("Lỗi khi tải bài viết");
    }
  });
}

function renderPosts(items) {
  items.forEach(item => {
    const card = `<div class="post-card">
        <div class="post-title">${escapeHtml(item.tieuDe || 'Không tiêu đề')}</div>
        <div class="post-summary">${escapeHtml(item.tomTat || '')}</div>
        <div class="post-meta">Tác giả: ${escapeHtml(item.tacGia || 'Ẩn')}</div>
      </div>`;
    $("#posts").append(card);
  });
}

function escapeHtml(s) {
  if (!s) return '';
  return String(s).replace(/[&<>"'`]/g, function (m) {
    return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','`':'&#96;'}[m]);
  });
}
