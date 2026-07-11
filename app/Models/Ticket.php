<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

#[Fillable(['tenant_id', 'created_by', 'assigned_to', 'subject', 'description', 'status', 'priority'])]
class Ticket extends Model
{
    public function tenant(): BelongsTo { return $this->belongsTo(Tenant::class); }
    public function creator(): BelongsTo { return $this->belongsTo(User::class, 'created_by'); }
    public function assignee(): BelongsTo { return $this->belongsTo(User::class, 'assigned_to'); }
    public function messages(): HasMany { return $this->hasMany(Message::class); }
}
