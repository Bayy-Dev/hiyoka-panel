@extends('layouts.admin')

@section('title')
    Administration
@endsection

@section('content-header')
    <h1>Administrative Overview<small>A quick glance at your system.</small></h1>
    <ol class="breadcrumb">
        <li><a href="{{ route('admin.index') }}">Admin</a></li>
        <li class="active">Index</li>
    </ol>
@endsection

@section('content')
<div class="row">
    <div class="col-xs-12">
        <div class="box
            @if($version->isLatestPanel())
                box-success
            @else
                box-danger
            @endif
        ">
            <div class="box-header with-border">
                <h3 class="box-title">System Information</h3>
            </div>
            <div class="box-body">
                @if ($version->isLatestPanel())
                    You are running {{ config('app.name') }} on Pterodactyl version <code>{{ config('app.version') }}</code>. Your panel is up-to-date!
                @else
                    Your panel is <strong>not up-to-date!</strong> The latest version is <a href="https://github.com/Pterodactyl/Panel/releases/v{{ $version->getPanel() }}" target="_blank"><code>{{ $version->getPanel() }}</code></a> and you are currently running version <code>{{ config('app.version') }}</code>. You can find instructions on how to update your panel <a href="https://pterodactyl.io/panel/1.0/updating.html">here</a>.
                @endif
            </div>
        </div>
    </div>
</div>
<div class="hiyoka-links">
    <a class="btn btn-warning" href="{{ $version->getDiscord() }}" target="_blank" rel="noopener"><i class="fa fa-fw fa-support"></i> Get Help <small>(via Discord)</small></a>
    <a class="btn btn-primary" href="https://pterodactyl.io" target="_blank" rel="noopener"><i class="fa fa-fw fa-link"></i> Documentation</a>
    <a class="btn btn-primary" href="https://github.com/pterodactyl/panel" target="_blank" rel="noopener"><i class="fa fa-fw fa-github"></i> GitHub Panel</a>
    <a class="btn btn-default" href="https://github.com/Bayy-Dev/hiyoka-panel" target="_blank" rel="noopener"><i class="fa fa-fw fa-github"></i> GitHub Theme</a>
    <a class="btn btn-success" href="{{ $version->getDonations() }}" target="_blank" rel="noopener"><i class="fa fa-fw fa-money"></i> Support the Project</a>
</div>
@endsection
