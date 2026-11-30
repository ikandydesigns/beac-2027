# BEAC 2027 website builder.
# Reads _src/pages/*.html (with a small front-matter block), wraps them in _src/layout.html,
# expands shorthand macros (icons, form fields), and writes finished pages next to this script.
# Run:  powershell -ExecutionPolicy Bypass -File build.ps1
# Set $Prototype = $false when the site is ready to go live (removes the prototype banner, allows indexing).

$ErrorActionPreference = 'Stop'
$Prototype = $true
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$src  = Join-Path $root '_src'
$utf8 = New-Object System.Text.UTF8Encoding $false
function Read-F($p){ [System.IO.File]::ReadAllText($p, [System.Text.Encoding]::UTF8) }
function Write-F($p,$t){ [System.IO.File]::WriteAllText($p, $t, $utf8) }

$layout = Read-F (Join-Path $src 'layout.html')

# ---------- icons ----------
$icons = @{
 calendar='<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>'
 pin='<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>'
 mic='<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10v1a7 7 0 01-14 0v-1M12 18v4M8 22h8"/>'
 users='<path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>'
 network='<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M10.5 7.2L6.5 16.8M13.5 7.2l4 9.6M7.5 19h9"/>'
 clip='<path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M9 14l2 2 4-4"/>'
 star='<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>'
 building='<path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6M9 10h.01M15 10h.01"/>'
 doc='<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>'
 heart='<path d="M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 00-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 000-7.8z"/>'
 clock='<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>'
 check='<path d="M20 6L9 17l-5-5"/>'
 info='<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>'
 arrow='<path d="M5 12h14M13 6l6 6-6 6"/>'
 mail='<path d="M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2z"/><path d="M22 6l-10 7L2 6"/>'
 shield='<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>'
 ticket='<path d="M2 9a3 3 0 010 6v3a1 1 0 001 1h18a1 1 0 001-1v-3a3 3 0 010-6V6a1 1 0 00-1-1H3a1 1 0 00-1 1z"/><path d="M13 5v2M13 11v2M13 17v2"/>'
 bed='<path d="M2 20v-8a2 2 0 012-2h16a2 2 0 012 2v8M2 16h20M6 10V7a2 2 0 012-2h8a2 2 0 012 2v3"/>'
 car='<path d="M5 17H3v-5l2-5h14l2 5v5h-2"/><circle cx="7.5" cy="17" r="2"/><circle cx="16.5" cy="17" r="2"/><path d="M3 12h18"/>'
 chev='<path d="M6 9l6 6 6-6"/>'
 bag='<path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><path d="M3 6h18M16 10a4 4 0 01-8 0"/>'
 bulb='<path d="M9 18h6M10 22h4M12 2a7 7 0 00-4 12.7c.6.5 1 1.2 1 2V17h6v-.3c0-.8.4-1.5 1-2A7 7 0 0012 2z"/>'
 globe='<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 010 20 15 15 0 010-20z"/>'
 download='<path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/>'
 access='<circle cx="12" cy="4.5" r="2"/><path d="M5 8l7 1 7-1M12 9v5M9 22l3-8 3 8"/>'
 coffee='<path d="M18 8h1a4 4 0 010 8h-1M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4zM6 1v3M10 1v3M14 1v3"/>'
 print='<path d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>'
}
function Icon($name){
  $sw = if($name -eq 'chev'){3}else{1.8}
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + $sw + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + $icons[$name] + '</svg>'
}

# ---------- partials ----------
$partials = @{}
Get-ChildItem (Join-Path $src 'partials') -Filter *.html -ErrorAction SilentlyContinue | ForEach-Object { $partials[$_.BaseName] = Read-F $_.FullName }

# ---------- form field macro ----------
$script:fid = 0
function Slug($s){ ($s.ToLower() -replace '[^a-z0-9]+','-').Trim('-') }
function Make-Field($m){
  $script:fid++
  $type=$m.Groups[1].Value; $name=$m.Groups[2].Value; $label=$m.Groups[3].Value; $flags=$m.Groups[4].Value.Trim(); $extra=$m.Groups[5].Value.Trim()
  if($extra -match '^(.*)\|\s*(rows:\d+)\s*$'){ $extra=$Matches[1]; $flags=($flags+' '+$Matches[2]).Trim() }
  $extra=$extra.TrimEnd('|').Trim()
  while($extra -match '^((ac|rows):\S+)\s*$'){ $flags=($flags+' '+$Matches[1]).Trim(); $extra='' }
  $id = "f$($script:fid)-$name"
  $req=$false; $cls='field'; $show=''; $words=''; $accept=''; $multi=''; $rows=''; $ac=''; $must=''
  foreach($fl in ($flags -split '\s+')){
    if($fl -eq ''){continue}
    switch -Regex ($fl){
      '^req$'{$req=$true}
      '^half$'{$cls+=' half'}
      '^third$'{$cls+=' third'}
      '^must$'{$must=' data-must'}
      '^multi$'{$multi=' multiple'}
      '^show:(.+)$'{$show=' data-show-if="'+$Matches[1]+'"'}
      '^words:(.+)$'{$words=' data-words="'+$Matches[1]+'"'}
      '^accept:(.+)$'{$accept=' accept="'+$Matches[1]+'"'}
      '^rows:(\d+)$'{$rows=' rows="'+$Matches[1]+'"'}
      '^ac:(.+)$'{$ac=' autocomplete="'+$Matches[1]+'"'}
    }
  }
  $star = if($req){'<span class="req" aria-hidden="true"> *</span>'}else{''}
  $reqA = if($req){' required aria-required="true"'}else{''}
  $err  = '<p class="err" id="'+$id+'-e" role="alert" hidden></p>'
  switch($type){
    {$_ -in 'text','email','tel','url','number','date'} {
      $hint = if($extra){'<p class="hint" id="'+$id+'-h">'+$extra+'</p>'}else{''}
      $dby = if($extra){$id+'-h '+$id+'-e'}else{$id+'-e'}
      return '<div class="'+$cls+'"'+$show+'><label for="'+$id+'">'+$label+$star+'</label>'+$hint+'<input id="'+$id+'" name="'+$name+'" type="'+$type+'"'+$reqA+$ac+' aria-describedby="'+$dby+'">'+$err+'</div>'
    }
    'textarea' {
      $hint = if($extra){'<p class="hint" id="'+$id+'-h">'+$extra+'</p>'}else{''}
      $dby = if($extra){$id+'-h '+$id+'-e'}else{$id+'-e'}
      $r = if($rows){$rows}else{' rows="5"'}
      return '<div class="'+$cls+'"'+$show+'><label for="'+$id+'">'+$label+$star+'</label>'+$hint+'<textarea id="'+$id+'" name="'+$name+'"'+$r+$reqA+$words+' aria-describedby="'+$dby+'"></textarea>'+$err+'</div>'
    }
    'select' {
      $opts='<option value="">Select&hellip;</option>'
      foreach($o in ($extra -split ';')){ if($o.Trim() -eq ''){continue}; $p=$o -split '=',2; $t=$p[0].Trim(); $v= if($p.Count -gt 1){$p[1].Trim()}else{Slug $t}; $opts+='<option value="'+$v+'">'+$t+'</option>' }
      return '<div class="'+$cls+'"'+$show+'><label for="'+$id+'">'+$label+$star+'</label><select id="'+$id+'" name="'+$name+'"'+$reqA+' aria-describedby="'+$id+'-e">'+$opts+'</select>'+$err+'</div>'
    }
    {$_ -in 'radio','check'} {
      $it = if($type -eq 'radio'){'radio'}else{'checkbox'}
      $html=''; $k=0
      foreach($o in ($extra -split ';')){ if($o.Trim() -eq ''){continue}; $k++; $p=$o -split '=',2; $t=$p[0].Trim(); $v= if($p.Count -gt 1){$p[1].Trim()}else{Slug $t}
        $html+='<label class="choice-card" for="'+$id+'-'+$k+'"><input type="'+$it+'" id="'+$id+'-'+$k+'" name="'+$name+'" value="'+$v+'"><span>'+$t+'</span></label>' }
      $dr = if($req){' data-required'}else{''}
      return '<fieldset class="'+$cls+'"'+$show+$dr+'><legend>'+$label+$star+'</legend><div class="choices">'+$html+'</div>'+$err+'</fieldset>'
    }
    'check1' {
      return '<div class="'+$cls+'"'+$show+'><label class="choice-card" for="'+$id+'"><input type="checkbox" id="'+$id+'" name="'+$name+'" value="yes"'+$must+'><span>'+$label+'</span></label>'+$err+'</div>'
    }
    'file' {
      $hint = if($extra){'<p class="hint" id="'+$id+'-h">'+$extra+'</p>'}else{''}
      return '<div class="'+$cls+'"'+$show+'><label for="'+$id+'">'+$label+$star+'</label>'+$hint+'<input id="'+$id+'" name="'+$name+'" type="file"'+$accept+$multi+$reqA+'>'+$err+'</div>'
    }
  }
  return '<!-- unknown field type '+$type+' -->'
}

$tick = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>'
function Expand($t){
  for($pass=0;$pass -lt 3;$pass++){
    $t = [regex]::Replace($t,'\{\{inc:([\w-]+)\}\}',[System.Text.RegularExpressions.MatchEvaluator]{ param($m) $partials[$m.Groups[1].Value] })
  }
  $t = [regex]::Replace($t,'\{\{i:(\w+)\}\}',[System.Text.RegularExpressions.MatchEvaluator]{ param($m) Icon $m.Groups[1].Value })
  $t = [regex]::Replace($t,'\{\{f (\w+)\|(\w+)\|([^|}]*)\|([^|}]*)(?:\|([^}]*))?\}\}',[System.Text.RegularExpressions.MatchEvaluator]{ param($m) Make-Field $m })
  $t = [regex]::Replace($t,'\{\{sec ([^}]+)\}\}',[System.Text.RegularExpressions.MatchEvaluator]{ param($m) '<h4 class="fsec">'+$m.Groups[1].Value+'</h4>' })
  $t = [regex]::Replace($t,'\{\{foot ([^}]+)\}\}',[System.Text.RegularExpressions.MatchEvaluator]{ param($m) '<div class="form-foot"><button class="btn btn-red" type="submit">'+$m.Groups[1].Value+' <span class="arr" aria-hidden="true">&rarr;</span></button><p class="demo-note">Prototype form: validation works, but nothing is sent or stored until the site goes live.</p></div>' })
  $t = $t.Replace('{{success}}','<div class="success" role="status"><div class="tick">'+$tick+'</div><h3>Received. Thank you.</h3><p class="msg"></p><p class="demo-note">Prototype: this confirmation is simulated. Nothing was sent or stored.</p></div>')
  $t = [regex]::Replace($t,'\{\{tbc:([^}]+)\}\}',[System.Text.RegularExpressions.MatchEvaluator]{ param($m) '<span class="tbc">'+$m.Groups[1].Value+'</span>' })
  return $t
}

# ---------- build pages ----------
$robots = if($Prototype){'noindex, nofollow'}else{'index, follow'}
$protoHtml = if($Prototype){'<div class="proto" role="note">Design prototype &mdash; not the live site &middot; Forms are in demo mode &middot; Items marked &ldquo;To be confirmed&rdquo; are waiting on BEAC</div>'}else{''}
$count=0
Get-ChildItem (Join-Path $src 'pages') -Filter *.html | ForEach-Object {
  $slug = $_.BaseName
  $raw = Read-F $_.FullName
  $meta=@{}
  $fm = [regex]::Match($raw,'(?s)^---\r?\n(.*?)\r?\n---\r?\n(.*)$')
  if($fm.Success){
    foreach($line in ($fm.Groups[1].Value -split '\r?\n')){ $lm=[regex]::Match($line,'^(\w+):\s*(.*)$'); if($lm.Success){ $meta[$lm.Groups[1].Value]=$lm.Groups[2].Value.Trim() } }
    $body=$fm.Groups[2].Value
  } else { throw "Missing front matter in $($_.Name)" }
  $title = if($slug -eq 'index'){'BEAC Equity Conference 2027 | Leading with Equity | Champaign, Illinois'}else{$meta['title']+' | BEAC Equity Conference 2027'}
  $pageRobots = if($meta['robots']){$meta['robots']}else{$robots}
  $out = $layout.Replace('{{content}}',$body)
  $out = $out.Replace('{{title}}',$title).Replace('{{desc}}',$meta['desc']).Replace('{{robots}}',$pageRobots).Replace('{{proto}}',$protoHtml)
  foreach($g in 'attend','present','partner','more'){ $out = $out.Replace('{{cur_'+$g+'}}', $(if($meta['group'] -eq $g){' cur'}else{''})) }
  $out = Expand $out
  $out = [regex]::Replace($out,'<section class="ph-x" style="--bg:url\(''([^'']+)''\)">','<section class="ph-x"><img class="ph-bg" src="$1" alt="" role="presentation">')
  $out = $out.Replace('href="'+$slug+'.html" data-n','href="'+$slug+'.html" aria-current="page"').Replace(' data-n>','>')
  Write-F (Join-Path $root "$slug.html") $out
  $count++
}

# ---------- extras ----------
$ics = "BEGIN:VCALENDAR`r`nVERSION:2.0`r`nPRODID:-//BEAC//Equity Conference 2027//EN`r`nBEGIN:VEVENT`r`nUID:beac-equity-2027@beac`r`nDTSTAMP:20261128T000000Z`r`nDTSTART;VALUE=DATE:20270422`r`nDTEND;VALUE=DATE:20270424`r`nSUMMARY:BEAC Equity Conference 2027 (6th Annual)`r`nLOCATION:I Hotel and Conference Center\, 1900 S 1st St\, Champaign\, IL 61820`r`nDESCRIPTION:The 6th Annual BEAC Equity Conference. Details and updates at the conference website.`r`nEND:VEVENT`r`nEND:VCALENDAR`r`n"
Write-F (Join-Path $root 'assets\BEAC-Equity-Conference-2027.ics') $ics
if($Prototype){ Write-F (Join-Path $root 'robots.txt') "User-agent: *`nDisallow: /`n" }
Write-Host "Built $count pages."
